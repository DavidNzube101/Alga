"use client"

import { Check } from "lucide-react"

interface OnboardingSuccessProps {
  userType: "company" | "freelancer" | null
  onDashboardRedirect: () => void
}

export default function OnboardingSuccess({ userType, onDashboardRedirect }: OnboardingSuccessProps) {
  return (
    <div className="max-w-2xl mx-auto px-4 space-y-12 text-center">
      {/* Success Animation */}
      <div className="space-y-8">
        <div className="inline-block">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent p-1 mx-auto">
            <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
              <Check className="w-12 h-12 text-primary" />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl font-bold">Welcome to Alga!</h1>
          <p className="text-xl text-[#8f908f] max-w-lg mx-auto">
            {userType === "company"
              ? "Your payroll platform is ready. Let's add your first team member and start managing payments."
              : "Your wallet is ready to receive payments. Connect Telegram to manage everything on the go."}
          </p>
        </div>
      </div>

      {/* Next Steps */}
      <div className="space-y-4 bg-card border border-border rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-left">What's Next</h2>
        <div className="space-y-3">
          {userType === "company" ? (
            <>
              <div className="flex gap-4 text-left">
                <div className="w-8 h-8 rounded-[15px] bg-black flex items-center justify-center flex-shrink-0 font-bold text-background">
                  1
                </div>
                <div>
                  <p className="font-semibold">Fund Your Wallet</p>
                  <p className="text-sm text-[#8f908f]">Transfer KZTE to your payroll account</p>
                </div>
              </div>
              <div className="flex gap-4 text-left">
                <div className="w-8 h-8 rounded-[15px] bg-red flex items-center justify-center flex-shrink-0 font-bold text-background">
                  2
                </div>
                <div>
                  <p className="font-semibold">Add Team Members</p>
                  <p className="text-sm text-[#8f908f]">Import your employee list or add them manually</p>
                </div>
              </div>
              <div className="flex gap-4 text-left">
                <div className="w-8 h-8 rounded-[15px] bg-black flex items-center justify-center flex-shrink-0 font-bold text-background">
                  3
                </div>
                <div>
                  <p className="font-semibold">Schedule Your First Payroll</p>
                  <p className="text-sm text-[#8f908f]">Set up payment schedule and automate it</p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex gap-4 text-left">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center flex-shrink-0 font-bold text-background">
                  1
                </div>
                <div>
                  <p className="font-semibold">Connect Telegram</p>
                  <p className="text-sm text-[#8f908f]">Manage your wallet and payments via Telegram</p>
                </div>
              </div>
              <div className="flex gap-4 text-left">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center flex-shrink-0 font-bold text-background">
                  2
                </div>
                <div>
                  <p className="font-semibold">Share Your Profile</p>
                  <p className="text-sm text-[#8f908f]">Let clients know you're ready to work</p>
                </div>
              </div>
              <div className="flex gap-4 text-left">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center flex-shrink-0 font-bold text-background">
                  3
                </div>
                <div>
                  <p className="font-semibold">Get Paid Instantly</p>
                  <p className="text-sm text-[#8f908f]">Receive KZTE payments directly to your wallet</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* CTA Button */}
      <button
        onClick={onDashboardRedirect}
        className="px-8 py-3 rounded-[15px] bg-black text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition hover:scale-105 active:scale-95"
      >
        Go to Dashboard
      </button>
    </div>
  )
}
