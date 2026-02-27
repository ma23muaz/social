'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { getCurrentUser, logOutUser } from "@/services/auth"; // Fixed: logOutUser (with capital O)

export default function Home() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const result = await getCurrentUser();
      
      if (result?.success) {
        setUser(result.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Error checking user:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      const result = await logOutUser(); // Fixed: using correct function name
      if (result?.success) {
        setUser(null);
        console.log("Logged out successfully");
      } else {
        console.error("Logout failed:", result?.error);
      }
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  if (loading) {
    return (
      <div style={{ 
        textAlign: 'center', 
        marginTop: '50px',
        fontSize: '18px',
        color: '#666'
      }}>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div style={{ 
      maxWidth: '800px', 
      margin: '0 auto', 
      padding: '20px',
      textAlign: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ 
        color: '#333', 
        marginBottom: '30px',
        fontSize: '2.5rem'
      }}>
        Welcome To Hawaasummaa Social Media
      </h1>

      {user ? (
        // Logged In View
        <div style={{
          backgroundColor: '#f5f5f5',
          padding: '30px',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ 
            color: '#1976d2', 
            marginBottom: '20px',
            fontSize: '1.8rem'
          }}>
            Welcome Back! 👋
          </h2>
          
          <div style={{ 
            textAlign: 'left', 
            maxWidth: '400px', 
            margin: '0 auto',
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
          }}>
            <p style={{ margin: '10px 0' }}>
              <strong style={{ color: '#555' }}>Name:</strong>{' '}
              <span style={{ color: '#333' }}>{user.name || 'Not provided'}</span>
            </p>
            <p style={{ margin: '10px 0' }}>
              <strong style={{ color: '#555' }}>Email:</strong>{' '}
              <span style={{ color: '#333' }}>{user.email}</span>
            </p>
            <p style={{ margin: '10px 0' }}>
              <strong style={{ color: '#555' }}>User ID:</strong>{' '}
              <span style={{ color: '#333', fontSize: '14px' }}>
                {user.id}
              </span>
            </p>
          </div>
          
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500',
              marginTop: '25px',
              transition: 'background-color 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#c82333'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#dc3545'}
          >
            Logout
          </button>
        </div>
      ) : (
        // Not Logged In View
        <div style={{
          backgroundColor: '#f9f9f9',
          padding: '50px 30px',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ 
            color: '#666', 
            marginBottom: '20px',
            fontSize: '1.8rem'
          }}>
            You are not logged in
          </h2>
          
          <p style={{ 
            color: '#666', 
            marginBottom: '35px',
            fontSize: '1.1rem',
            lineHeight: '1.6'
          }}>
            Please login or create an account to connect with friends
            and share your moments with the world.
          </p>
          
          <div style={{ 
            display: 'flex', 
            gap: '20px', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link 
              href="/login"
              style={{
                backgroundColor: '#1976d2',
                color: 'white',
                textDecoration: 'none',
                padding: '14px 40px',
                borderRadius: '6px',
                fontSize: '16px',
                fontWeight: '500',
                transition: 'background-color 0.3s',
                display: 'inline-block'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#1565c0'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#1976d2'}
            >
              Login
            </Link>
            
            <Link 
              href="/register"
              style={{
                backgroundColor: '#28a745',
                color: 'white',
                textDecoration: 'none',
                padding: '14px 40px',
                borderRadius: '6px',
                fontSize: '16px',
                fontWeight: '500',
                transition: 'background-color 0.3s',
                display: 'inline-block'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#218838'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#28a745'}
            >
              Sign Up
            </Link>
          </div>

          <p style={{ 
            marginTop: '30px', 
            color: '#999',
            fontSize: '0.9rem'
          }}>
            New to Hawaasummaa? Join our community today!
          </p>
        </div>
      )}

      {/* Public Content - Visible to everyone */}
      <div style={{ 
        marginTop: '50px',
        padding: '20px',
        borderTop: '1px solid #eee'
      }}>
        <h3 style={{ color: '#333', marginBottom: '15px' }}>
          Connect with the world
        </h3>
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          Share your thoughts, connect with friends, and discover amazing content
          from people around the globe. Join Hawaasummaa today!
        </p>
      </div>
    </div>
  );
}