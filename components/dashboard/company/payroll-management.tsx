"use client"

import { Plus, Play, Edit2 } from "lucide-react"

const payrolls = [
  { id: 1, date: "Nov 30", employees: 52, amount: "262,500", status: "Scheduled" },
  { id: 2, date: "Nov 15", employees: 50, amount: "251,000", status: "Completed" },
  { id: 3, date: "Oct 31", employees: 50, amount: "251,000", status: "Completed" },
]

export default function PayrollManagement() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Payroll Management</h2>
          <p className="text-[#8f908f]">Schedule and manage your payroll payments</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-lg transition flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Payroll
        </button>
      </div>

      {/* Payroll List */}
      <div className="space-y-4">
        {payrolls.map((payroll) => (
          <div
            key={payroll.id}
            className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg">{payroll.date}</h3>
                <p className="text-sm text-[#8f908f]">
                  {payroll.employees} employees • {payroll.amount} KZTE
                </p>
              </div>
              <div
                className={`px-3 py-1 rounded-full text-xs font-semibold ${payroll.status === "Completed" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"}`}
              >
                {payroll.status}
              </div>
            </div>

            <div className="flex gap-2">
              {payroll.status === "Scheduled" ? (
                <>
                  <button className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-lg transition flex items-center justify-center gap-2">
                    <Play className="w-4 h-4" />
                    Run Now
                  </button>
                  <button className="px-4 py-2 rounded-lg border border-border text-foreground hover:border-primary transition">
                    <Edit2 className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <button className="w-full px-4 py-2 rounded-lg border border-border text-foreground hover:border-primary transition">
                  View Details
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
