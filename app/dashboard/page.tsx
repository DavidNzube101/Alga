// app/dashboard/page.tsx
// This file would be a server component that can call server actions

import { redirect } from 'next/navigation';
import { getUser } from '@civic/auth-web3/nextjs';
import { storeUserInFirestore } from '@/lib/actions';

export default async function DashboardPage() {
  // Get the authenticated user
  const user = await getUser();
  
  if (!user) {
    // If not authenticated, redirect to auth page
    redirect('/auth');
  }

  // Store user in Firestore via backend (only if user doesn't already exist)
  try {
    await storeUserInFirestore();
  } catch (error) {
    console.error('Error storing user in Firestore:', error);
    // Don't block the page load if user storage fails
  }

  // Redirect to freelancer dashboard as default
  redirect('/dashboard/freelancer');
}