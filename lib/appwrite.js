import { Client, Account, Databases, ID, Query } from 'appwrite';

const client = new Client();

// Use environment variables instead of hardcoded values
client
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || 'https://fra.cloud.appwrite.io/v1')
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || '69a0330100125ae0788f');

// Services
export const account = new Account(client);
export const databases = new Databases(client);
export { ID, Query };

export const DATABASE_ID = '69a0439c002848d65039';

export const COLLECTIONS = {
  USERS: 'users',
  POSTS: 'posts',
  COMMENTS: 'comments'
};