"use client"

import type React from "react"

import { useState } from "react"
import { Check, GithubIcon } from "lucide-react"

interface FreelancerOnboardingProps {
  onSuccess: () => void
}

const EXPERTISE_OPTIONS = [
  "Software Development",
  "UI/UX Design",
  "Product Management",
  "Data Science & Analytics",
  "Marketing & Growth",
  "Content Writing",
  "Video Editing",
  "Graphic Design",
  "Blockchain Development",
  "DevOps & Cloud Engineering",
  "Sales & Business Development",
  "Project Management",
  "Customer Support",
  "Finance & Accounting",
]

export default function FreelancerOnboarding({ onSuccess }: FreelancerOnboardingProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    bio: "",
    expertise: "",
    twitter: "",
    github: "",
    website: "",
  })
  const [loading, setLoading] = useState(false)
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null)
  const [showExpertiseDropdown, setShowExpertiseDropdown] = useState(false)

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
        userType: "freelancer",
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
        <h2 className="text-4xl font-bold">Create Your Profile</h2>
        <p className="text-lg text-[#8f908f]">Let's get to know you better</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-card border border-border rounded-2xl p-8">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-[#8f908f]">Step 2 of 3</span>
            <span className="text-[#8f908f]">60%</span>
          </div>
          <div className="w-full h-2 bg-border rounded-full overflow-hidden">
            <div className="h-full w-3/5 bg-gradient-to-r from-primary to-accent" />
          </div>
        </div>

        {/* Name Fields */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-[#8f908f] mb-2">First Name *</label>
            <input
              type="text"
              name="firstName"
              placeholder="John"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text-[#8f908f]"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8f908f] mb-2">Last Name *</label>
            <input
              type="text"
              name="lastName"
              placeholder="Doe"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text-[#8f908f]"
              required
            />
          </div>
        </div>

        {/* Username */}
        <div>
          <label className="block text-sm font-medium text-[#8f908f] mb-2">Username *</label>
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8f908f]">@</span>
              <input
                type="text"
                name="username"
                placeholder="johndoe"
                value={formData.username}
                onChange={(e) => {
                  handleChange(e)
                  checkUsername(e.target.value)
                }}
                className="w-full pl-8 pr-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text-[#8f908f]"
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

        {/* Bio */}
        <div>
          <label className="block text-sm font-medium text-[#8f908f] mb-2">Bio *</label>
          <textarea
            name="bio"
            placeholder="Tell us about yourself..."
            value={formData.bio}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text-[#8f908f]"
            required
          />
          <p className="text-xs text-[#8f908f] mt-1">{formData.bio.length}/200 characters</p>
        </div>

        {/* Expertise */}
        <div>
          <label className="block text-sm font-medium text-[#8f908f] mb-2">Field of Expertise *</label>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExpertiseDropdown(!showExpertiseDropdown)}
              className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary transition text-foreground text-left placeholder:text-[#8f908f] flex justify-between items-center"
            >
              {formData.expertise || "Select your expertise"}
              <span className="text-[#8f908f]">▼</span>
            </button>
            {showExpertiseDropdown && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-10 max-h-48 overflow-y-auto">
                {EXPERTISE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, expertise: option }))
                      setShowExpertiseDropdown(false)
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-primary/20 transition text-foreground"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Social Links */}
        <div className="space-y-4">
          <h3 className="font-semibold text-foreground">Social Links (Optional)</h3>
          <div>
            <label className="block text-sm font-medium text-[#8f908f] mb-2">Twitter</label>
            <div className="flex gap-2">
              <span className="px-4 py-3 rounded-lg bg-background border border-border text-[#8f908f]">@</span>
              <input
                type="text"
                name="twitter"
                placeholder="yourhandle"
                value={formData.twitter}
                onChange={handleChange}
                className="flex-1 px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text-[#8f908f]"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8f908f] mb-2">GitHub</label>
            <div className="flex gap-2">
              <span className="px-4 py-3 rounded-lg bg-background border border-border text-[#8f908f]">
                <GithubIcon className="w-5 h-5 text-[#8f908f]" />
              </span>
              <input
                type="text"
                name="github"
                placeholder="username"
                value={formData.github}
                onChange={handleChange}
                className="flex-1 px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text-[#8f908f]"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#8f908f] mb-2">Website</label>
            <input
              type="url"
              name="website"
              placeholder="https://example.com"
              value={formData.website}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition text-foreground placeholder:text-[#8f908f]"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={
            loading ||
            !formData.firstName ||
            !formData.lastName ||
            !formData.username ||
            !formData.bio ||
            !formData.expertise
          }
          className={`w-full px-6 py-3 rounded-lg bg-black text-background font-semibold transition ${
            loading ? "opacity-75 cursor-not-allowed" : "hover:shadow-lg hover:shadow-primary/50 active:scale-95"
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {loading ? "Creating your profile..." : "Finish Setup"}
        </button>
      </form>
    </div>
  )
}
