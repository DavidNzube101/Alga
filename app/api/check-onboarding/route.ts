import { NextRequest } from 'next/server';
import { getUser } from '@civic/auth-web3/nextjs';

export async function GET(request: NextRequest) {
  try {
    // Get the authenticated user from Civic Auth
    const user = await getUser();
    
    if (!user) {
      return Response.json({ error: 'User not authenticated' }, { status: 401 });
    }

    // Check if user has an email
    if (!user.email) {
      console.error('User object does not contain email:', user);
      return Response.json({ error: 'User email not available' }, { status: 500 });
    }

    // Call your backend to get user data from Firestore
    const backendResponse = await fetch(`${process.env.BACKEND_API_URL}/api/auth/user/${encodeURIComponent(user.email)}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!backendResponse.ok) {
      if (backendResponse.status === 404) {
        // User doesn't exist in our database yet, this is ok
        // Return default values indicating user needs onboarding
        console.log('User not found in database, needs onboarding');
        return Response.json({ 
          completeOnboarding: false,
          userType: null,
          user: null
        });
      } else {
        const errorData = await backendResponse.json();
        console.error('Error fetching user data:', errorData);
        return Response.json({ error: 'Failed to fetch user data', details: errorData }, { status: 500 });
      }
    }

    const userData = await backendResponse.json();
    
    // Check if user has completed onboarding
    const hasCompletedOnboarding = userData.user?.completeOnboarding || false;
    const userType = userData.user?.userType || 'default'; // Could be 'freelancer', 'client', etc.
    
    return Response.json({ 
      completeOnboarding: hasCompletedOnboarding,
      userType: userType,
      user: userData.user
    });
  } catch (error) {
    console.error('Error in check-onboarding API route:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}