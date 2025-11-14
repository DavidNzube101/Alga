import { NextRequest } from 'next/server';
import { getUser } from '@civic/auth-web3/nextjs';

export async function GET(request: NextRequest) {
  try {
    // Get URL parameters
    const { searchParams } = new URL(request.url);
    const username = searchParams.get('username');
    
    if (!username) {
      return Response.json({ error: 'Username parameter is required' }, { status: 400 });
    }

    // Call your backend to check if username exists
    const backendResponse = await fetch(`${process.env.BACKEND_API_URL}/api/check-username/${username}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!backendResponse.ok) {
      const errorData = await backendResponse.json();
      console.error('Error checking username:', errorData);
      return Response.json({ error: 'Failed to check username', details: errorData }, { status: 500 });
    }

    const result = await backendResponse.json();
    
    return Response.json({ 
      username,
      available: !result.exists, // Return true if username is NOT taken
      message: result.exists ? 'Username is already taken' : 'Username is available'
    });
  } catch (error) {
    console.error('Error in check-username API route:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}