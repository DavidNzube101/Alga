"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Zap, Check } from "lucide-react"
import { useUser } from "@civic/auth-web3/react"

export default function AuthPage() {
  const { signIn, signOut, authenticate, user, isLoading, isAuthenticated } = useUser()
  const [loading, setLoading] = useState(false)

  const handleCivicLogin = async () => {
    try {
      setLoading(true)
      await signIn()
      // The redirect will be handled by the useEffect
    } catch (error) {
      console.error("Civic login failed:", error)
    } finally {
      setLoading(false)
    }
  }

  // Handle redirect after Civic login
  useEffect(() => {
    if (isAuthenticated) {
      // Check if user has completed onboarding
      const checkOnboardingStatus = async () => {
        try {
          const response = await fetch('/api/check-onboarding');
          const result = await response.json();
          
          if (!response.ok) {
            console.error('Error checking onboarding status:', result.error);
            // Default to onboarding if there's an error to ensure user can complete it
            window.location.href = "/onboarding";
            return;
          }
          
          if (result.completeOnboarding) {
            // User has completed onboarding, go to appropriate dashboard
            window.location.href = result.userType === 'freelancer' ? "/dashboard/freelancer" : "/dashboard";
          } else {
            // User needs to complete onboarding
            window.location.href = "/onboarding";
          }
        } catch (error) {
          console.error('Error checking onboarding status:', error);
          // Default to onboarding if there's an error
          window.location.href = "/onboarding";
        }
      };
      
      checkOnboardingStatus();
    }
  }, [isAuthenticated])

  // Function to store user in Firestore via backend
  const storeUserInFirestore = async () => {
    try {
      const response = await fetch('/api/store-user', {
        method: 'POST',
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        console.error('Error storing user:', errorData);
      } else {
        const result = await response.json();
        console.log('User stored successfully:', result);
      }
    } catch (error) {
      console.error('Error calling store-user API:', error);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent cursor-pointer">
              Alga  
            </div>
          </Link>
          <Link href="/">
            <button className="text-secondary hover:text-foreground transition">← Back</button>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="min-h-screen pt-16 grid md:grid-cols-2 gap-0">
        {/* Left Side - Animated Illustration */}
        <div className="hidden md:flex relative overflow-hidden bg-gradient-to-br from-primary/20 via-background to-accent/20 items-center justify-center">
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-primary/30 rounded-full blur-3xl animate-pulse" />
            <div
              className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/30 rounded-full blur-3xl animate-pulse"
              style={{ animationDelay: "1s" }}
            />
          </div>

          <div className="relative z-10 text-center px-8 space-y-8">
            <div className="inline-block">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary to-accent p-1 mb-8 mx-auto">
                <div className="w-full h-full rounded-2xl bg-background flex items-center justify-center">
                  <Zap className="w-16 h-16 text-primary" />
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h2 className="text-3xl font-bold">Your Wallet</h2>
              <h2 className="text-3xl font-bold">Instantly Created</h2>
              <p className="text-[#8f908f] max-w-xs mx-auto">
                No seed phrases. No complexity. Just instant access to your embedded Solana wallet powered by Civic.
              </p>
            </div>
            <div className="space-y-2 pt-4">
              <div className="flex items-center gap-3 text-sm">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Fully secured by Civic</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>KZTE ready from day one</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>Instant, transparent payments</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Auth Form */}
        <div className="flex items-center justify-center px-4 py-20">
          <div className="w-full max-w-md space-y-8">
            {/* Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl font-bold">Join Alga</h1>
              <p className="text-[#8f908f]">Get your embedded Solana wallet instantly—no seed phrases, no complexity</p>
            </div>

            {/* Civic Auth Buttons */}
            <div className="space-y-3">
              <button 
                onClick={handleCivicLogin}
                disabled={loading}
                className="w-full px-4 py-3 rounded-full border border-border bg-card hover:border-primary hover:bg-card/80 transition font-semibold flex items-center cursor-pointer justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <img src="/civic.png" alt="Civic Icon" className="h-5 w-5 rounded-[50px]" />
                {loading ? "Processing..." : "Continue with Civic"}
              </button>
            </div>

            {/* Civic Info Box */}
            <div className="p-4 rounded-lg bg-card border border-border/50">
              <p className="text-xs text-[#8f908f] text-center">
                Your wallet is created automatically and secured by Civic. Access it anytime with your login. No seed
                phrases needed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
