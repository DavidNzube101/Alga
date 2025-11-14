"use client"

import type React from "react"

import { Edit2, Save, X } from "lucide-react"
import { useState } from "react"

interface ProfileSettingsProps {
  userData?: any;
}

export default function ProfileSettings({ userData }: ProfileSettingsProps) {
  const [isEditing, setIsEditing] = useState(false)
  
  // Use actual profile data from userData or provide defaults
  const [profile, setProfile] = useState({
    firstName: userData?.firstName || "Aidar",
    lastName: userData?.lastName || "Kamaldin",
    username: userData?.username || "aidar_designer",
    bio: userData?.bio || "UI/UX Designer & Frontend Developer",
    expertise: userData?.expertise || "UI/UX Design",
    twitter: userData?.twitter || "aidar_design",
    github: userData?.github || "aidarkamaldin",
    website: userData?.website || "https://aidardesign.com",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="p-6 rounded-xl bg-card border border-border flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-black flex items-center justify-center text-2xl font-bold text-background">
            {profile.firstName?.[0]?.toUpperCase()}{profile.lastName?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <h2 className="text-2xl font-bold">
              {profile.firstName} {profile.lastName}
            </h2>
            <p className="text-[#8f908f]">@{profile.username}</p>
          </div>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-4 py-2 rounded-lg border border-border text-foreground hover:border-primary transition flex items-center gap-2"
        >
          {isEditing ? (
            <>
              <X className="w-4 h-4" />
              Cancel
            </>
          ) : (
            <>
              <Edit2 className="w-4 h-4" />
              Edit Profile
            </>
          )}
        </button>
      </div>

      {/* Profile Form */}
      {isEditing ? (
        <form className="space-y-6 p-6 rounded-xl bg-card border border-border">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-[#8f908f] mb-2">First Name</label>
              <input
                type="text"
                name="firstName"
                value={profile.firstName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#8f908f] mb-2">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={profile.lastName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#8f908f] mb-2">Username</label>
            <div className="flex gap-2">
              <span className="px-4 py-3 rounded-lg bg-background border border-border text-[#8f908f]">@</span>
              <input
                type="text"
                name="username"
                value={profile.username}
                onChange={handleChange}
                className="flex-1 px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#8f908f] mb-2">Bio</label>
            <textarea
              name="bio"
              value={profile.bio}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#8f908f] mb-2">Expertise</label>
            <select
              name="expertise"
              value={profile.expertise}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition"
            >
              <option>UI/UX Design</option>
              <option>Frontend Development</option>
              <option>Full Stack Development</option>
              <option>Backend Development</option>
              <option>DevOps</option>
            </select>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-[#8f908f] mb-2">Twitter</label>
              <input
                type="text"
                name="twitter"
                value={profile.twitter}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#8f908f] mb-2">GitHub</label>
              <input
                type="text"
                name="github"
                value={profile.github}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#8f908f] mb-2">Website</label>
              <input
                type="url"
                name="website"
                value={profile.website}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-lg transition flex items-center justify-center gap-2"
            onClick={() => setIsEditing(false)}
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-card border border-border">
            <p className="text-sm text-[#8f908f] mb-1">Bio</p>
            <p className="text-foreground">{profile.bio}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-card border border-border">
              <p className="text-sm text-[#8f908f] mb-1">Expertise</p>
              <p className="text-foreground font-medium">{profile.expertise}</p>
            </div>
            <div className="p-4 rounded-lg bg-card border border-border">
              <p className="text-sm text-[#8f908f] mb-1">Member Since</p>
              <p className="text-foreground font-medium">
                {userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'November 2024'}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-card border border-border">
            <p className="text-sm text-[#8f908f] mb-3">Social Links</p>
            <div className="space-y-2">
              <a
                href={`https://twitter.com/${profile.twitter}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-primary hover:underline"
              >
                Twitter: @{profile.twitter}
              </a>
              <a
                href={`https://github.com/${profile.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-primary hover:underline"
              >
                GitHub: {profile.github}
              </a>
              <a
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-primary hover:underline"
              >
                Website: {profile.website}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
