"use client"

import { useState } from "react"
import { ChevronRight, Building2, Briefcase, CheckCircle2 } from "lucide-react"
import CompanyOnboarding from "@/components/onboarding/company-onboarding"
import FreelancerOnboarding from "@/components/onboarding/freelancer-onboarding"
import OnboardingSuccess from "@/components/onboarding/onboarding-success"

type UserType = "company" | "freelancer" | null
type Step = "type" | "details" | "success"

export default function OnboardingPage() {
  const [userType, setUserType] = useState<UserType>(null)
  const [step, setStep] = useState<Step>("type")

  const handleSelectType = (type: UserType) => {
    setUserType(type)
    setStep("details")
  }

  const handleSuccess = () => {
    setStep("success")
  }

  const handleDashboardRedirect = () => {
    if (userType === "company") {
      window.location.href = "/dashboard/company";
    } else if (userType === "freelancer") {
      window.location.href = "/dashboard/freelancer";
    } else {
      // Default to main dashboard if userType is not set
      window.location.href = "/dashboard";
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <img src="/alga-logo.png" alt="Alga Logo" className="h-10 rounded-[10px] w-10" />
          <div className="flex items-center gap-2 text-sm text-[#8f908f]">
            <span>Step</span>
            <span className="font-bold text-foreground">
              {step === "type" ? "1 of 2" : step === "details" ? "2 of 2" : "✓"}
            </span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="min-h-screen pt-24 pb-12">
        {step === "type" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              <div className="text-center space-y-4 max-w-2xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-bold">Choose Your Path</h1>
                <p className="text-xl text-[#8f908f]">
                  Are you managing a team or working independently? Let's set up your account.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
                {/* Company Option */}
                <button
                  onClick={() => handleSelectType("company")}
                  className="group relative p-8 rounded-2xl border border-border bg-card hover:border-primary hover:bg-card/80 transition overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
                  <div className="relative space-y-6">
                    <div className="inline-block p-4 rounded-xl bg-black">
                      <Building2 className="w-8 h-8 text-background" />
                    </div>
                    <div className="text-left space-y-2">
                      <h3 className="text-2xl font-bold">I'm a Company</h3>
                      <p className="text-[#8f908f]">Manage payroll for your team</p>
                    </div>
                    <div className="space-y-2 pt-4">
                      <div className="text-sm text-[#8f908f] flex items-center gap-2"><CheckCircle2 className="h-4 w-4 bg-black text-white rounded-lg"/> Add team members</div>
                      <div className="text-sm text-[#8f908f] flex items-center gap-2"><CheckCircle2 className="h-4 w-4 bg-black text-white rounded-lg"/> Schedule payments</div>
                      <div className="text-sm text-[#8f908f] flex items-center gap-2"><CheckCircle2 className="h-4 w-4 bg-black text-white rounded-lg"/> Track spending</div>
                    </div>
                    <div className="flex items-center gap-2 text-primary group-hover:gap-3 transition pt-4">
                      <span>Get Started</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </button>

                {/* Freelancer Option */}
                <button
                  onClick={() => handleSelectType("freelancer")}
                  className="group relative p-8 rounded-2xl border border-border bg-card hover:border-primary hover:bg-card/80 transition overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
                  <div className="relative space-y-6">
                    <div className="inline-block p-4 rounded-xl bg-black">
                      <Briefcase className="w-8 h-8 text-background" />
                    </div>
                    <div className="text-left space-y-2">
                      <h3 className="text-2xl font-bold">I'm a Freelancer</h3>
                      <p className="text-[#8f908f]">Get paid instantly</p>
                    </div>
                    <div className="space-y-2 pt-4">
                      <div className="text-sm text-[#8f908f] flex items-center gap-2"><CheckCircle2 className="h-4 w-4 bg-black text-white rounded-lg"/> Instant payments</div>
                      <div className="text-sm text-[#8f908f] flex items-center gap-2"><CheckCircle2 className="h-4 w-4 bg-black text-white rounded-lg"/> Manage via Telegram</div>
                      <div className="text-sm text-[#8f908f] flex items-center gap-2"><CheckCircle2 className="h-4 w-4 bg-black text-white rounded-lg"/> Withdraw anytime</div>
                    </div>
                    <div className="flex items-center gap-2 text-primary group-hover:gap-3 transition pt-4">
                      <span>Get Started</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}

        {step === "details" && userType === "company" && <CompanyOnboarding onSuccess={handleSuccess} />}

        {step === "details" && userType === "freelancer" && <FreelancerOnboarding onSuccess={handleSuccess} />}

        {step === "success" && <OnboardingSuccess userType={userType} onDashboardRedirect={handleDashboardRedirect} />}
      </div>
    </div>
  )
}
