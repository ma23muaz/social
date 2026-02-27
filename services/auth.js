import { account, ID } from "@/lib/appwrite";

export async function registerUser(email, password, name) {
  try {
    console.log('Registering user: ', email);

    const user = await account.create(
      ID.unique(),
      email,
      password,
      name
    );

    console.log("User created successfully");

    await loginUser(email, password);

    return { 
      success: true, 
      userId: user.$id 
    };
  } catch (error) {
    console.log("Registration Error: ", error || error.message);

    return {
      success: false,
      error: error.message || 'Registration Failed. Try different email'
    };
  }
}

export async function loginUser(email, password) {
  try {
    console.log('Logging in: ', email);

    const session = await account.createEmailPasswordSession(email, password);
    console.log('session created', session.$id);

    const user = await account.get();

    console.log('Logged in as: ', user.name, user.email);
    
    return {
      success: true,
      session,
      user
    };
  } catch (error) {
    console.log("Login Error:", error || error.message);

    return {
      success: false,
      error: error.message || 'Login Failed. Check email/password'
    };
  }
}

export async function logOutUser() {
  try {
    await account.deleteSession('current');
    console.log("Logged Out Successfully");

    return {
      success: true
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

export async function getCurrentUser() {
  try {
    const user = await account.get();
    console.log('Current user: ', user.email);

    return {
      success: true,
      user: {
        id: user.$id,
        email: user.email,
        name: user.name
      }
    };
  } catch (error) {
    console.log('No user logged in');

    return {
      success: false,
      error: "No user logged in"
    };
  }
}

export async function checkAuthStatus() {
  try {
    await account.get();
    return true;
  } catch (error) {
    return false;
  }
}