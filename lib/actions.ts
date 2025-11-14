'use server';

import { getUser } from '@civic/auth-web3/nextjs';

export async function storeUserInFirestore() {
  try {
    // Get the authenticated user from Civic Auth
    const user = await getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    // Extract user data
    const userData = {
      email: user.email,
      civicId: user.id,
      name: user.name || user.email?.split('@')[0] || 'Unknown User',
      // Include any other user properties you want to store
    };

    // Call your backend to store the user
    const response = await fetch(`${process.env.BACKEND_API_URL}/api/auth/user-created`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Error storing user in backend:', errorData);
      throw new Error(`Failed to store user: ${errorData.error}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error in storeUserInFirestore server action:', error);
    throw error;
  }
}