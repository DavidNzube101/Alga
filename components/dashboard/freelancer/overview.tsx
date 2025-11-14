"use client"

import { Wallet, TrendingUp, Clock, ArrowDownRight, Zap } from "lucide-react"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

interface FreelancerOverviewProps {
  userData?: any;
}

export default function FreelancerOverview({ userData }: FreelancerOverviewProps) {
  // Use actual data from userData or provide defaults
  const totalEarned = userData?.totalEarned || 145700;
  const currentMonthEarnings = userData?.currentMonthEarnings || 16200;
  const kzteBalance = userData?.kzteBalance || 87500;
  const pendingPayments = userData?.pendingPayments || 3200;
  const pendingPaymentsCount = userData?.pendingPaymentsCount || 1;
  const monthlyGrowth = userData?.monthlyGrowth || 11.7;

  // Use actual earnings data from userData or provide defaults
  const earningsData = userData?.earningsHistory || [
    { month: "Aug", earnings: 8500 },
    { month: "Sep", earnings: 12000 },
    { month: "Oct", earnings: 14500 },
    { month: "Nov", earnings: 16200 },
  ];

  // Use actual recent payments data from userData or provide defaults
  const recentPayments = userData?.recentPayments || [
    { id: 1, from: "TechCorp Kazakhstan", amount: "5,000", date: "Nov 15", status: "Completed" },
    { id: 2, from: "StartUp Labs", amount: "3,500", date: "Nov 10", status: "Completed" },
    { id: 3, from: "Design Agency X", amount: "4,200", date: "Nov 5", status: "Completed" },
    { id: 4, from: "Web Solutions", amount: "2,800", date: "Oct 30", status: "Completed" },
  ];
  return (
    <div className="space-y-8">
      {/* Metrics Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Earned */}
        <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm text-[#8f908f]">Total Earned (All Time)</p>
              <p className="text-3xl font-bold">{totalEarned.toLocaleString()}</p>
              <p className="text-xs text-primary">≈ ${totalEarned.toLocaleString()} USD</p>
            </div>
            <div className="p-3 rounded-lg bg-primary/20">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        {/* This Month */}
        <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm text-[#8f908f]">This Month's Earnings</p>
              <p className="text-3xl font-bold">{currentMonthEarnings.toLocaleString()}</p>
              <p className="text-xs text-primary">↑ {monthlyGrowth}% from last month</p>
            </div>
            <div className="p-3 rounded-lg bg-primary/20">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        {/* KZTE Balance */}
        <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm text-[#8f908f]">KZTE Balance</p>
              <p className="text-3xl font-bold">{kzteBalance.toLocaleString()}</p>
              <p className="text-xs text-[#8f908f]">Last updated now</p>
            </div>
            <div className="p-3 rounded-lg bg-primary/20">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        {/* Pending */}
        <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm text-[#8f908f]">Pending Payments</p>
              <p className="text-3xl font-bold">{pendingPayments.toLocaleString()}</p>
              <p className="text-xs text-primary">{pendingPaymentsCount} payment{pendingPaymentsCount !== 1 ? 's' : ''} pending</p>
            </div>
            <div className="p-3 rounded-lg bg-primary/20">
              <Clock className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Earnings Trend */}
        <div className="lg:col-span-2 p-6 rounded-xl bg-card border border-border">
          <h3 className="font-semibold mb-4">Earnings Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={earningsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
              <XAxis stroke="#A3A3A3" />
              <YAxis stroke="#A3A3A3" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1A1A1A",
                  border: "1px solid #262626",
                  borderRadius: "8px",
                }}
              />
              <Line type="monotone" dataKey="earnings" stroke="#A855F7" strokeWidth={2} dot={{ fill: "#A855F7" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Actions */}
        <div className="p-6 rounded-xl bg-card border border-border">
          <h3 className="font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full px-4 py-3 rounded-lg bg-black text-background font-semibold hover:shadow-lg hover:shadow-accent/50 transition flex items-center justify-center gap-2">
              <ArrowDownRight className="w-4 h-4" />
              Withdraw Funds
            </button>
            <button className="w-full px-4 py-3 rounded-lg border border-border text-foreground hover:border-primary hover:bg-primary/10 transition flex items-center justify-center gap-2">
              <Zap className="w-4 h-4" />
              Connect Telegram
            </button>
            <button className="w-full px-4 py-3 rounded-lg border border-border text-foreground hover:border-primary hover:bg-primary/10 transition">
              View Profile
            </button>
          </div>
        </div>
      </div>

      {/* Recent Payments */}
      <div className="p-6 rounded-xl bg-card border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Recent Payments</h3>
          <button className="text-primary text-sm hover:underline">View All →</button>
        </div>
        <div className="space-y-3">
          {recentPayments.map((payment) => (
            <div key={payment.id} className="flex items-center justify-between p-3 rounded-lg bg-background">
              <div>
                <p className="font-medium">{payment.from}</p>
                <p className="text-xs text-[#8f908f]">{payment.date}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-primary">{payment.amount} KZTE</p>
                <p className="text-xs text-green-400">{payment.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
