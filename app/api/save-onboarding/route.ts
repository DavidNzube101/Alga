import { NextRequest } from 'next/server';
import { getUser } from '@civic/auth-web3/nextjs';

export async function POST(request: NextRequest) {
  try {
    // Get the authenticated user from Civic Auth
    const user = await getUser();
    
    if (!user) {
      return Response.json({ error: 'User not authenticated' }, { status: 401 });
    }

    // Get onboarding data from request
    const onboardingData = await request.json();
    
    // Add onboarding completion flag and user type
    const updateData = {
      ...onboardingData,
      completeOnboarding: true,
      userType: onboardingData.userType,
      onboardedAt: new Date().toISOString()
    };

    // Call your backend to update the user in Firestore
    const backendResponse = await fetch(`${process.env.BACKEND_API_URL}/api/auth/user/${user.email}`, {
      method: 'PATCH', // or PUT depending on your backend implementation
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updateData),
    });

    if (!backendResponse.ok) {
      const errorData = await backendResponse.json();
      console.error('Error updating user data:', errorData);
      return Response.json({ error: 'Failed to update user data', details: errorData }, { status: 500 });
    }

    const result = await backendResponse.json();
    
    return Response.json({ 
      message: 'Onboarding data saved successfully', 
      user: result.user 
    });
  } catch (error) {
    console.error('Error in save-onboarding API route:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}