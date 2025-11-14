"use client"

import { Download, Calendar } from "lucide-react"
import { useState } from "react"

interface EarningsHistoryProps {
  userData?: any;
}

export default function EarningsHistory({ userData }: EarningsHistoryProps) {
  // Use actual data from userData or provide defaults
  const allPayments = userData?.paymentHistory || [
    {
      id: 1,
      from: "TechCorp Kazakhstan",
      project: "UI Design System",
      amount: "5,000",
      date: "2024-11-15",
      status: "Completed",
    },
    {
      id: 2,
      from: "StartUp Labs",
      project: "Mobile App Design",
      amount: "3,500",
      date: "2024-11-10",
      status: "Completed",
    },
    {
      id: 3,
      from: "Design Agency X",
      project: "Website Redesign",
      amount: "4,200",
      date: "2024-11-05",
      status: "Completed",
    },
    {
      id: 4,
      from: "Web Solutions",
      project: "React Components",
      amount: "2,800",
      date: "2024-10-30",
      status: "Completed",
    },
    {
      id: 5,
      from: "TechCorp Kazakhstan",
      project: "UI Design System - Phase 2",
      amount: "6,500",
      date: "2024-10-25",
      status: "Completed",
    },
    {
      id: 6,
      from: "StartUp Labs",
      project: "Dashboard Development",
      amount: "4,100",
      date: "2024-10-20",
      status: "Completed",
    },
  ];

  // Extract summary data from userData or provide defaults
  const totalEarnings = userData?.totalEarnings || 145700;
  const currentMonthEarnings = userData?.currentMonthEarnings || 16200;
  const averagePayment = userData?.averagePayment || 3950;
  
  const [filterStatus, setFilterStatus] = useState("All")

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Earnings History</h2>
          <p className="text-secondary">Track all your payments and earnings</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-black text-background font-semibold hover:shadow-lg transition flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-4 flex-wrap">
        {["All", "This Month", "Last Month", "Last 3 Months"].map((filter) => (
          <button
            key={filter}
            onClick={() => setFilterStatus(filter)}
            className={`px-4 py-2 rounded-lg transition ${
              filterStatus === filter
                ? "bg-black text-background"
                : "bg-card border border-border text-foreground hover:border-primary"
            }`}
          >
            {filter}
          </button>
        ))}
        <button className="px-4 py-2 rounded-lg border border-border text-foreground hover:border-primary transition flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          Custom Range
        </button>
      </div>

      {/* Earnings Summary */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-card border border-border">
          <p className="text-sm text-secondary mb-1">Total Earnings</p>
          <p className="text-2xl font-bold">{totalEarnings.toLocaleString()} KZTE</p>
        </div>
        <div className="p-4 rounded-lg bg-card border border-border">
          <p className="text-sm text-secondary mb-1">This Month</p>
          <p className="text-2xl font-bold">{currentMonthEarnings.toLocaleString()} KZTE</p>
        </div>
        <div className="p-4 rounded-lg bg-card border border-border">
          <p className="text-sm text-secondary mb-1">Average Payment</p>
          <p className="text-2xl font-bold">{averagePayment.toLocaleString()} KZTE</p>
        </div>
      </div>

      {/* Payments Table */}
      <div className="rounded-xl bg-card border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-6 py-4 text-left text-sm font-semibold text-secondary">From</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-secondary">Project</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-secondary">Amount</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-secondary">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-secondary">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-secondary">Action</th>
              </tr>
            </thead>
            <tbody>
              {allPayments.map((payment) => (
                <tr key={payment.id} className="border-b border-border hover:bg-background/50 transition">
                  <td className="px-6 py-4 text-sm font-medium">{payment.from}</td>
                  <td className="px-6 py-4 text-sm text-secondary">{payment.project}</td>
                  <td className="px-6 py-4 text-sm font-semibold">{payment.amount} KZTE</td>
                  <td className="px-6 py-4 text-sm text-secondary">{new Date(payment.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400">
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button className="text-primary hover:underline">View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
