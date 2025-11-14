"use client"

import type React from "react"

import { useState } from "react"
import { Check } from "lucide-react"

interface CompanyOnboardingProps {
  onSuccess: () => void
}

export default function CompanyOnboarding({ onSuccess }: CompanyOnboardingProps) {
  const [formData, setFormData] = useState({
    companyName: "",
    username: "",
    description: "",
    website: "",
    twitter: "",
  })
  const [loading, setLoading] = useState(false)
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const checkUsername = async (username: string) => {
    if (!username) {
      setUsernameAvailable(null);
      return;
    }
    
    try {
      // Call the API to check username availability
      const response = await fetch(`/api/check-username?username=${encodeURIComponent(username)}`);
      const data = await response.json();
      
      if (response.ok) {
        setUsernameAvailable(data.available); // true if available, false if taken
      } else {
        console.error('Error checking username:', data.error);
        setUsernameAvailable(null); // Reset status on error
      }
    } catch (error) {
      console.error('Error in username check:', error);
      setUsernameAvailable(null); // Reset status on error
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      // Prepare onboarding data
      const onboardingData = {
        ...formData,
        userType: "company",
        completeOnboarding: true,
        onboardedAt: new Date().toISOString()
      };
      
      // Send onboarding data to backend via API route
      const response = await fetch('/api/save-onboarding', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(onboardingData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        console.error('Error saving onboarding data:', errorData);
        throw new Error(errorData.message || 'Failed to save onboarding data');
      }
      
      const result = await response.json();
      console.log('Onboarding data saved successfully:', result);
    } catch (error) {
      console.error('Error in onboarding submission:', error);
      // You might want to show an error message to the user here
    } finally {
      setLoading(false)
      onSuccess()
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 space-y-8">
      <div className="space-y-4">
        <h2 className="text-4xl font-bold">Set Up Your Company</h2>
        <p className="text-lg text=[#8f908f]">Complete your profile in just a few steps</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-card border border-border rounded-2xl p-8">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text=[#8f908f]">Step 2 of 3</span>
            <span className="text=[#8f908f]">60%</span>
          </div>
          <div className="w-full h-2 bg-border rounded-full overflow-hidden">
            <div className="h-full w-3/5 bg-gradient-to-r from-primary to-accent" />
          </div>
        </div>

        {/* Company Name */}
        <div>
          <label className="block text-sm font-medium text=[#8f908f] mb-2">Company Name *</label>
          <input
            type="text"
            name="companyName"
            placeholder="Acme Corporation"
            value={formData.companyName}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text=[#8f908f]"
            required
          />
        </div>

        {/* Username */}
        <div>
          <label className="block text-sm font-medium text=[#8f908f] mb-2">Company Username *</label>
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text=[#8f908f]">@</span>
              <input
                type="text"
                name="username"
                placeholder="companyname"
                value={formData.username}
                onChange={(e) => {
                  handleChange(e)
                  checkUsername(e.target.value)
                }}
                className="w-full pl-8 pr-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text=[#8f908f]"
                required
              />
            </div>
            {usernameAvailable !== null && (
              <div
                className={`px-4 py-3 rounded-lg flex items-center gap-2 ${usernameAvailable ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}
              >
                <Check className="w-4 h-4" />
                <span className="text-sm">{usernameAvailable ? "Available" : "Taken"}</span>
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text=[#8f908f] mb-2">About Your Company *</label>
          <textarea
            name="description"
            placeholder="Tell us about your company..."
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text=[#8f908f]"
            required
          />
          <p className="text-xs text=[#8f908f] mt-1">{formData.description.length}/300 characters</p>
        </div>

        {/* Website */}
        <div>
          <label className="block text-sm font-medium text=[#8f908f] mb-2">Website (Optional)</label>
          <input
            type="url"
            name="website"
            placeholder="https://example.com"
            value={formData.website}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text=[#8f908f]"
          />
        </div>

        {/* Twitter */}
        <div>
          <label className="block text-sm font-medium text=[#8f908f] mb-2">Twitter Handle (Optional)</label>
          <div className="flex gap-2">
            <span className="px-4 py-3 rounded-lg bg-background border border-border text=[#8f908f]">@</span>
            <input
              type="text"
              name="twitter"
              placeholder="yourhandle"
              value={formData.twitter}
              onChange={handleChange}
              className="flex-1 px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text=[#8f908f]"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !formData.companyName || !formData.username || !formData.description}
          className={`w-full px-6 py-3 rounded-lg bg-black text-background font-semibold transition ${
            loading ? "opacity-75 cursor-not-allowed" : "hover:shadow-lg hover:shadow-primary/50 active:scale-95"
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {loading ? "Setting up your company..." : "Continue"}
        </button>
      </form>
    </div>
  )
}
