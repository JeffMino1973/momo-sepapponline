import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "69106b18d5c4d02a5030bb2d", 
  requiresAuth: true // Ensure authentication is required for all operations
});
