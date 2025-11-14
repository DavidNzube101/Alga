import { NextRequest } from 'next/server';
import { getUser } from '@civic/auth-web3/nextjs';

export async function POST(request: NextRequest) {
  try {
    // Get the authenticated user from Civic Auth
    const user = await getUser();
    
    if (!user) {
      return Response.json({ error: 'User not authenticated' }, { status: 401 });
    }

    // Extract user data
    const userData = {
      email: user.email,
      civicId: user.id,
      name: user.name || user.email?.split('@')[0] || 'Unknown User',
      // Include any other user properties you want to store
    };

    // Call your backend to store the user
    const backendResponse = await fetch(`${process.env.BACKEND_API_URL}/api/auth/user-created`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!backendResponse.ok) {
      const errorData = await backendResponse.json();
      console.error('Error storing user in backend:', errorData);
      return Response.json({ error: 'Failed to store user data', details: errorData }, { status: 500 });
    }

    const result = await backendResponse.json();
    
    return Response.json({ 
      message: 'User stored successfully', 
      user: result.user 
    });
  } catch (error) {
    console.error('Error in store-user API route:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}