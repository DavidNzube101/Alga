"use client"

import { Send, Download, Plus } from "lucide-react"

const transactions = [
  { id: 1, type: "Payroll Payment", amount: "-262,500", date: "Nov 15", status: "Completed" },
  { id: 2, type: "Wallet Funding", amount: "+500,000", date: "Nov 10", status: "Completed" },
  { id: 3, type: "Payroll Payment", amount: "-251,000", date: "Oct 31", status: "Completed" },
]

export default function WalletManagement() {
  return (
    <div className="space-y-6">
      {/* Balance Card */}
      <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-border">
        <div className="space-y-6">
          <div>
            <p className="text-sm text-[#8f908f] mb-2">Your KZTE Balance</p>
            <p className="text-5xl font-bold">1,250,000 KZTE</p>
            <p className="text-sm text-[#8f908f] mt-2">≈ $1,250,000 USD</p>
          </div>

          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-lg transition flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Fund Wallet
            </button>
            <button className="px-6 py-3 rounded-lg border border-border text-foreground hover:border-primary transition flex items-center gap-2">
              <Send className="w-4 h-4" />
              Withdraw
            </button>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg">Transaction History</h3>
          <button className="text-primary text-sm hover:underline flex items-center gap-1">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        <div className="space-y-3">
          {transactions.map((tx) => (
            <div key={tx.id} className="p-4 rounded-lg bg-card border border-border flex items-center justify-between">
              <div>
                <p className="font-medium">{tx.type}</p>
                <p className="text-xs text-[#8f908f]">{tx.date}</p>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${tx.amount.startsWith("+") ? "text-green-400" : "text-red-400"}`}>
                  {tx.amount}
                </p>
                <p className="text-xs text-[#8f908f]">{tx.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
