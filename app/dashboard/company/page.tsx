"use client"

import { useState, useEffect } from "react"
import { LogOut, Menu, X, Home, Users, Zap, Wallet, BarChart3, Settings } from "lucide-react"
import Link from "next/link"
import { useUser } from "@civic/auth-web3/react"
import DashboardOverview from "@/components/dashboard/company/overview"
import TeamManagement from "@/components/dashboard/company/team-management"
import PayrollManagement from "@/components/dashboard/company/payroll-management"
import WalletManagement from "@/components/dashboard/company/wallet-management"
import ReportsPage from "@/components/dashboard/company/reports"

type ActiveTab = "overview" | "team" | "payroll" | "wallet" | "reports" | "settings"

export default function CompanyDashboard() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [userData, setUserData] = useState<any>(null);
  const { user, isLoading, isAuthenticated } = useUser();

  const navItems = [
    { id: "overview", label: "Dashboard", icon: Home },
    { id: "team", label: "Team", icon: Users },
    { id: "payroll", label: "Payroll", icon: Zap },
    { id: "wallet", label: "Wallet", icon: Wallet },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  // Fetch user data from backend
  useEffect(() => {
    const fetchUserData = async () => {
      if (isAuthenticated && user?.email) {
        try {
          const response = await fetch(`/api/auth/user/${encodeURIComponent(user.email)}`);
          if (response.ok) {
            const result = await response.json();
            setUserData(result.user);
          } else {
            console.error('Failed to fetch user data:', response.status);
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      }
    };

    fetchUserData();
  }, [isAuthenticated, user]);

  // Handle logout
  const handleLogout = () => {
    // The actual logout will be handled by Civic's useUser hook
    window.location.href = "/auth"; // Redirect to auth page after logout
  };

  // Get company display name
  const getCompanyName = () => {
    if (userData?.companyName) {
      return userData.companyName;
    } else if (user?.name) {
      return user.name;
    } else if (user?.email) {
      return user.email.split('@')[0]; // Use part before @ from email
    }
    return 'Company';
  };

  // Get initials for avatar
  const getInitials = () => {
    if (userData?.companyName) {
      const nameParts = userData.companyName.split(' ');
      return (nameParts[0][0] + (nameParts[1] ? nameParts[1][0] : '')).toUpperCase();
    } else if (user?.name) {
      const nameParts = user.name.split(' ');
      return (nameParts[0][0] + (nameParts[1] ? nameParts[1][0] : '')).toUpperCase();
    } else if (user?.email) {
      const name = user.email.split('@')[0];
      return name.slice(0, 2).toUpperCase();
    }
    return 'C';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-2xl font-bold">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect to auth if not authenticated
    if (typeof window !== 'undefined') {
      window.location.href = "/auth";
    }
    return null;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-card border-r border-border transition-all duration-300 z-40 ${
          sidebarOpen ? "w-64" : "w-20"
        }`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-border">
          {sidebarOpen && (
            <Link href="/">
              <div className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent cursor-pointer">
                Alga
              </div>
            </Link>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-background rounded-lg transition"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as ActiveTab)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition ${
                  activeTab === item.id
                    ? "bg-gradient-to-r from-primary to-accent text-background"
                    : "text-[#8f908f] hover:bg-background hover:text-foreground"
                }`}
                title={item.label}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            )
          })}
        </nav>

        {/* Logout */}
        <div className="absolute bottom-4 left-4 right-4">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-lg text-[#8f908f] hover:text-foreground hover:bg-background transition"
          >
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-20"}`}>
        {/* Top Navigation */}
        <nav className="sticky top-0 z-30 backdrop-blur-md bg-background/80 border-b border-border">
          <div className="h-16 px-8 flex items-center justify-between">
            <h1 className="text-2xl font-bold">{navItems.find((item) => item.id === activeTab)?.label}</h1>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-[#8f908f]">Welcome back</p>
                <p className="font-semibold">{getCompanyName()}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold">
                {getInitials()}
              </div>
            </div>
          </div>
        </nav>

        {/* Content Area */}
        <div className="p-8">
          {activeTab === "overview" && <DashboardOverview userData={userData} />}
          {activeTab === "team" && <TeamManagement userData={userData} />}
          {activeTab === "payroll" && <PayrollManagement userData={userData} />}
          {activeTab === "wallet" && <WalletManagement userData={userData} />}
          {activeTab === "reports" && <ReportsPage userData={userData} />}
          {activeTab === "settings" && (
            <div className="text-center py-12">
              <p className="text-[#8f908f]">Settings page coming soon</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
