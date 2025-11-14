"use client"

import { ArrowRight, Zap, Globe, Lock, Send, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function Home() {
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-background/80 border-b border-border animate-slide-down">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <img src="/alga-logo.png" alt="Alga Logo" className="h-10 w-10 rounded-[10px]" />
          <div className="hidden md:flex gap-8 items-center">
            <a href="#features" className="text-[#8f908f]  hover:text-foreground transition">
              Features
            </a>
            <a href="#how-it-works" className=" text-[#8f908f]  hover:text-foreground transition">
              How It Works
            </a>
            <a href="/blog" className="text-[#8f908f]  hover:text-foreground transition">
              Blog
            </a>
          </div>
          <div className="flex gap-3">
            <Link href="/auth">
              <button className="px-6 py-2 rounded-[15px] border border-border hover:border-primary text-[#8f908f]  hover:text-foreground transition">
                Login
              </button>
            </Link>
            <Link href="/auth">
              <button className="px-6 py-2 rounded-[15px] bg-black text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition hover:scale-105 active:scale-95">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-[url('/hero-bg.jpg')] contrast-75 relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center ">
        {/* Animated background gradient */}
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          />
          <div
            className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float"
            style={{ transform: `translateY(${-scrollY * 0.1}px)`, animationDelay: "1s" }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-bold leading-tight text-balance">
                  Forward-Thinking Payroll for{" "}
                  <span className="bg-gradient-to-r from-primary via-[#a2acb2] to-primary bg-clip-text text-transparent animate-gradient">
                    Kazakhstan
                  </span>
                </h1>
                <p className="text-xl text-black max-w-xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
                  Pay your team globally with KZTE. Instant, transparent, blockchain-powered payroll that just works.
                </p>
              </div>

              <div className="flex gap-4 flex-wrap animate-fade-in" style={{ animationDelay: "0.4s" }}>
                <Link href="/auth">
                  <button className="px-8 py-3 rounded-[15px] bg-black text-white font-semibold hover:shadow-lg hover:shadow-primary/50 transition hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer">
                    Get Started
                    <ArrowRight size={20} />
                  </button>
                </Link>
                <a href="https://t.me/AlgaPayBot" target="_blank" rel="noopener noreferrer">
                  <button className="px-8 flex items-center gap-2 py-3 rounded-[15px] bg-[#949594] backdrop-blur-sm border border-[#9ca6ab]/50 text-primary hover:border-primary hover:bg-primary/10 transition hover:scale-105 active:scale-95 cursor-pointer">
                    Try Telegram Bot
                    <img src="/icons8-telegram-50-grey.png" className="h-5 w-5 rounded-[50px]" />

                  </button>
                  
                </a>
              </div>

              {/* Social proof */}
              <div className="pt-4 space-y-2 animate-fade-in" style={{ animationDelay: "0.6s" }}>
                <p className="text-sm text-black">Trusted by teams across Central Asia</p>
                <div className="flex gap-4">
                  {["KZTE", "Solana", "Superteam"].map((org, idx) => (
                    <div
                      key={org}
                      className="h-10 px-4 rounded-[15px] bg-[#949594] backdrop-blur-sm border border-border flex items-center text-sm font-medium text-black hover-lift"
                      style={{ animationDelay: `${0.1 * idx}s` }}
                    >
                      {org}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Animated right side */}
            <div className="hidden md:block relative h-96 animate-scale-in">
              <div
                className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-2xl border border-border/50 backdrop-blur-sm hover-lift"
                style={{ transform: `rotateX(${scrollY * 0.02}deg)` }}
              >
                <div className="p-8 h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="h-3 bg-primary/40 rounded w-1/3 animate-pulse" />
                    <div className="h-2 bg-primary/30 rounded w-1/2 animate-pulse" style={{ animationDelay: "0.5s" }} />
                  </div>
                  <div className="text-center">
                    <p className="text-primary font-semibold">Lightning Fast</p>
                    <p className="text-4xl font-bold text-foreground">$0.00025</p>
                    <p className="text-sm text-grey">avg fee per transaction</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is KZTE Section */}
      <section id="features" className="bg-[url('/body-bg.jpg')] bg-contain py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            <div className="text-center space-y-4 max-w-2xl mx-auto animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold">Powered by KZTE</h2>
              <p className="text-lg text-[#62a0ea]">
                Kazakhstan's blockchain tenge. 1 KZTE = 1 KZT, always. Secure, transparent, and ready for the future.
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-stagger">
              {[
                { icon: Lock, title: "Fully Backed", desc: "1:1 by Kazakhstan Tenge" },
                { icon: Zap, title: "Instant Payments", desc: "Cross-border in seconds" },
                { icon: Globe, title: "Licensed & Regulated", desc: "By Intebix, fully compliant" },
                { icon: CheckCircle2, title: "Web3 Ready", desc: "Built for the future of finance" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:bg-card/80 transition hover:shadow-lg hover:shadow-primary/20 hover:scale-105 cursor-pointer"
                >
                  <item.icon className="w-10 h-10 text-[#62a0ea] mb-4 group-hover:text-accent transition" />
                  <h3 className="font-semibold text-lg text-[#62a0ea] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#8f908f]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solana Section */}
      <section className="py-20 relative bg-[url('/body-bg.jpg')] bg-contain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            <div className="text-center space-y-4 max-w-2xl mx-auto animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold">Built on Solana</h2>
              <p className="text-lg text-[#62a0ea]">
                Lightning-fast transactions, minimal fees, and maximum reliability
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-stagger">
              {[
                { num: "65,000", label: "TPS", desc: "Thousands of payrolls instantly" },
                { num: "$0.00025", label: "Avg Fee", desc: "Pay without burning budget" },
                { num: "Seconds", label: "Settlement", desc: "Global transfers instantly" },
                { num: "99.9%", label: "Uptime", desc: "Bank-grade security" },
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className="text-center p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition hover-lift"
                >
                  <p className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-[#62a0ea] mb-2">
                    {stat.num}
                  </p>
                  <p className="font-semibold  mb-1">{stat.label}</p>
                  <p className="text-sm text-[#8f908f]">{stat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            <div className="text-center space-y-4 max-w-2xl mx-auto animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold">How It Works</h2>
              <p className="text-lg text-[#8f908f]">Simple, transparent, and ready to go</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 animate-stagger">
              {/* For Companies */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">For Companies</h3>
                {["Sign Up & Connect", "Add Your Team", "Fund with KZTE", "Automate Payments", "Track Everything"].map(
                  (step, idx) => (
                    <div key={idx} className="flex gap-4 items-start hover:translate-x-2 transition-transform">
                      <div className="w-10 h-10 rounded-[15px] bg-black flex items-center justify-center font-bold text-background flex-shrink-0">
                        {idx + 1}
                      </div>
                      <div>
                        <p className="font-semibold">{step}</p>
                        <p className="text-sm text-[#8f908f]">Complete setup in minutes</p>
                      </div>
                    </div>
                  ),
                )}
              </div>

              {/* For Freelancers */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold">For Freelancers & Workers</h3>
                {[
                  "Quick Setup",
                  "Get Paid Instantly",
                  "Manage via Telegram",
                  "Convert or Hold",
                  "Full Transparency",
                ].map((step, idx) => (
                  <div key={idx} className="flex gap-4 items-start hover:translate-x-2 transition-transform">
                    <div className="w-10 h-10 rounded-[15px] bg-black flex items-center justify-center font-bold text-background flex-shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="font-semibold">{step}</p>
                      <p className="text-sm text-[#8f908f]">No bank account needed</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Telegram Bot Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold">Your Payroll in Your Pocket</h2>
                <p className="text-lg text-[#8f908f]">
                  Manage everything directly in Telegram. No app downloads, no complexity.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 animate-stagger">
                {[
                  "Check Balance",
                  "Payment Alerts",
                  "Withdraw Funds",
                  "View History",
                  "Custom Alerts",
                  "Multi-language",
                ].map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-3 rounded-lg bg-card border border-border hover-lift"
                  >
                    <CheckCircle2 size={18} className="text-primary flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="https://t.me/AlgaPayBot" target="_blank" rel="noopener noreferrer">
                <button className="px-8 py-3 rounded-md bg-black text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition hover:scale-105 active:scale-95 flex items-center gap-2 w-full md:w-auto justify-center">
                  <img src="/icons8-telegram-50.png" className="h-7 w-7 rounded-[50px]" />
                  Start Bot Now
                </button>
              </Link>
            </div>

            {/* Phone Mockup */}
            <div className="hidden md:block animate-scale-in">
              <div className="mx-auto w-80 h-96 bg-gradient-to-br from-card to-card/50 rounded-3xl border-8 border-border shadow-2xl shadow-primary/30 overflow-hidden hover-lift">
                <div className="w-full h-full p-4 bg-gradient-to-b from-primary/20 to-accent/20 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="h-2 bg-primary/40 rounded w-2/3 animate-pulse" />
                    <div className="h-2 bg-primary/30 rounded w-1/2 animate-pulse" style={{ animationDelay: "0.5s" }} />
                  </div>
                  <div className="text-center">
                    <p className="text-primary font-bold text-lg">@AlgaPayBot</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Ready to Move Forward?</h2>
            <p className="text-xl text-[#8f908f]">
              Join companies and freelancers building the future of payroll in Kazakhstan
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/auth">
              <button className="px-8 py-3 rounded-[15px] bg-black text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition hover:scale-105 active:scale-95">
                Register as Company
              </button>
            </Link>
            <Link href="/auth">
              <button className="px-8 py-3 rounded-[15px] border border-primary/50 text-primary hover:border-primary hover:bg-primary/10 transition hover:scale-105 active:scale-95">
                Join as Freelancer
              </button>
            </Link>
            {/* <a href="https://t.me/AlgaPayBot" target="_blank" rel="noopener noreferrer">
              <button className="px-8 py-3 rounded-[15px] border border-border text-foreground hover:border-accent hover:text-accent transition hover:scale-105 active:scale-95">
                Try Telegram Bot
              </button>
            </a> */}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-card/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8 animate-stagger">
            <div className="space-y-4">
              <h3 className="font-bold text-lg">Alga</h3>
              <p className="text-sm text-[#8f908f]">Forward-thinking payroll powered by KZTE and Solana</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Product</h4>
              <ul className="space-y-1 text-sm text-secondary">
                <li>
                  <a href="#how-it-works" className="text-[#8f908f] hover:text-[#62a0ea] transition">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#how-it-works-companies" className="text-[#8f908f] hover:text-foreground transition">
                    For Companies
                  </a>
                </li>
                <li>
                  <a href="#how-it-works-freelancers" className="text-[#8f908f] hover:text-foreground transition">
                    For Freelancers
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Resources</h4>
              <ul className="space-y-1 text-sm text-secondary">
                <li>
                  <a href="/blog" className="text-[#8f908f]  hover:text-foreground transition">
                    Blog
                  </a>
                </li>
                {/* <li>
                  <a href="#" className="text-[#8f908f] hover:text-foreground transition">
                    Documentation
                  </a>
                </li> 
                <li>
                  <a href="#" className="text-[#8f908f] hover:text-foreground transition">
                    FAQ
                  </a>
                </li> */}
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Legal</h4>
              <ul className="space-y-1 text-sm text-secondary">
                <li>
                  <a href="#" className="text-[#8f908f] hover:text-foreground transition">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#8f908f] hover:text-foreground transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="mailto:davidnzube2007@outlook.com" className="text-[#8f908f] hover:text-foreground transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-secondary">
            <p>© 2025 Alga. Built for Superteam KZ x Intebix Bounty</p>
            <p>Powered by KZTE & Solana</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
