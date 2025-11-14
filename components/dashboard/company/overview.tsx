"use client"

import { TrendingUp, Users, Calendar, WalletIcon, Zap } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

interface DashboardOverviewProps {
  userData?: any;
}

export default function DashboardOverview({ userData }: DashboardOverviewProps) {
  // Use actual data from userData or provide defaults
  const totalEmployees = userData?.totalEmployees || 52;
  const totalEmployeesGrowth = userData?.totalEmployeesGrowth || 5;
  const nextPayrollDate = userData?.nextPayrollDate || "Nov 30";
  const daysToNextPayroll = userData?.daysToNextPayroll || 15;
  const kzteBalance = userData?.kzteBalance || 1250000;
  const monthSpend = userData?.monthSpend || 262500;
  const monthSpendGrowth = userData?.monthSpendGrowth || 8.5;

  const spendingData = userData?.spendingHistory || [
    { month: "Aug", spend: 24000 },
    { month: "Sep", spend: 28500 },
    { month: "Oct", spend: 32000 },
    { month: "Nov", spend: 29500 },
  ];

  const departmentData = userData?.departmentBreakdown || [
    { name: "Engineering", value: 45 },
    { name: "Design", value: 20 },
    { name: "Sales", value: 18 },
    { name: "Operations", value: 17 },
  ];

  const COLORS = ["#14B8A6", "#A855F7", "#3B82F6", "#F59E0B"]

  const recentTransactions = userData?.recentTransactions || [
    { id: 1, employee: "John Doe", amount: "5,000", date: "Nov 15", status: "Completed" },
    { id: 2, employee: "Jane Smith", amount: "5,500", date: "Nov 15", status: "Completed" },
    { id: 3, employee: "Alex Chen", amount: "4,800", date: "Nov 15", status: "Completed" },
    { id: 4, employee: "Maria Garcia", amount: "5,200", date: "Nov 15", status: "Pending" },
  ];
  return (
    <div className="space-y-8">
      {/* Metrics Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Employees */}
        <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm text-[#8f908f]">Total Employees</p>
              <p className="text-3xl font-bold">{totalEmployees}</p>
              <p className="text-xs text-primary">↑ {totalEmployeesGrowth}% from last month</p>
            </div>
            <div className="p-3 rounded-lg bg-primary/20">
              <Users className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        {/* Next Payroll */}
        <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm text-[#8f908f]">Next Payroll</p>
              <p className="text-3xl font-bold">{nextPayrollDate}</p>
              <p className="text-xs text-primary">in {daysToNextPayroll} days</p>
            </div>
            <div className="p-3 rounded-lg bg-accent/20">
              <Calendar className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>

        {/* KZTE Balance */}
        <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm text-[#8f908f]">KZTE Balance</p>
              <p className="text-3xl font-bold">{kzteBalance.toLocaleString()}</p>
              <button className="text-xs text-primary hover:underline">Fund Wallet →</button>
            </div>
            <div className="p-3 rounded-lg bg-primary/20">
              <WalletIcon className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        {/* Month Spend */}
        <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <p className="text-sm text-[#8f908f]">This Month's Spend</p>
              <p className="text-3xl font-bold">{monthSpend.toLocaleString()}</p>
              <p className="text-xs text-primary">↑ {monthSpendGrowth}% from last month</p>
            </div>
            <div className="p-3 rounded-lg bg-accent/20">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Spending Trend */}
        <div className="lg:col-span-2 p-6 rounded-xl bg-card border border-border">
          <h3 className="font-semibold mb-4">Monthly Spending Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={spendingData}>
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
              <Line type="monotone" dataKey="spend" stroke="#14B8A6" strokeWidth={2} dot={{ fill: "#14B8A6" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Department Breakdown */}
        <div className="p-6 rounded-xl bg-card border border-border">
          <h3 className="font-semibold mb-4">Employees by Department</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1A1A1A",
                  border: "1px solid #262626",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="p-6 rounded-xl bg-card border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Recent Payments</h3>
            <button className="text-primary text-sm hover:underline">View All →</button>
          </div>
          <div className="space-y-3">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg bg-background">
                <div>
                  <p className="font-medium">{tx.employee}</p>
                  <p className="text-xs text-[#8f908f]">{tx.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{tx.amount} KZTE</p>
                  <p className={`text-xs ${tx.status === "Completed" ? "text-green-400" : "text-yellow-400"}`}>
                    {tx.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-6 rounded-xl bg-card border border-border">
          <h3 className="font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-lg hover:shadow-primary/50 transition flex items-center justify-center gap-2">
              <Zap className="w-4 h-4" />
              Run Payroll Now
            </button>
            <button className="w-full px-4 py-3 rounded-lg border border-border text-foreground hover:border-primary hover:bg-primary/10 transition flex items-center justify-center gap-2">
              <Users className="w-4 h-4" />
              Add Employee
            </button>
            <button className="w-full px-4 py-3 rounded-lg border border-border text-foreground hover:border-primary hover:bg-primary/10 transition flex items-center justify-center gap-2">
              <WalletIcon className="w-4 h-4" />
              Fund Wallet
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
