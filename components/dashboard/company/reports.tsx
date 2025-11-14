"use client"

import { Download, Calendar } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const reportData = [
  { employee: "John", amount: 5000 },
  { employee: "Jane", amount: 5500 },
  { employee: "Alex", amount: 4800 },
  { employee: "Maria", amount: 5200 },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Reports & Analytics</h2>
          <p className="text-[#8f908f]">Analyze your payroll and spending trends</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-lg transition flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>

      {/* Date Range */}
      <div className="flex gap-4">
        <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-background font-semibold">
          This Month
        </button>
        <button className="px-4 py-2 rounded-lg border border-border text-foreground hover:border-primary transition">
          Last Month
        </button>
        <button className="px-4 py-2 rounded-lg border border-border text-foreground hover:border-primary transition">
          Last 3 Months
        </button>
        <button className="px-4 py-2 rounded-lg border border-border text-foreground hover:border-primary transition flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          Custom
        </button>
      </div>

      {/* Chart */}
      <div className="p-6 rounded-xl bg-card border border-border">
        <h3 className="font-semibold mb-4">November Payroll Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={reportData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
            <XAxis stroke="#A3A3A3" dataKey="employee" />
            <YAxis stroke="#A3A3A3" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1A1A1A",
                border: "1px solid #262626",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="amount" fill="#14B8A6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-6 rounded-xl bg-card border border-border">
          <p className="text-sm text-[#8f908f] mb-2">Total Paid</p>
          <p className="text-3xl font-bold">262,500 KZTE</p>
        </div>
        <div className="p-6 rounded-xl bg-card border border-border">
          <p className="text-sm text-[#8f908f] mb-2">Average Salary</p>
          <p className="text-3xl font-bold">5,050 KZTE</p>
        </div>
        <div className="p-6 rounded-xl bg-card border border-border">
          <p className="text-sm text-[#8f908f] mb-2">Success Rate</p>
          <p className="text-3xl font-bold">100%</p>
        </div>
      </div>
    </div>
  )
}
