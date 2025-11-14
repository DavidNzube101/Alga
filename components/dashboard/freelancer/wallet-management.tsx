"use client"

import { Send, Plus, Copy, ExternalLink } from "lucide-react"
import { useState } from "react"

interface WalletManagementProps {
  userData?: any;
}

export default function WalletManagement({ userData }: WalletManagementProps) {
  // Use actual data from userData or provide defaults
  const kzteBalance = userData?.kzteBalance || 87500;
  const withdrawalMethods = userData?.withdrawalMethods || [
    { id: 1, type: "Bank Account", label: "Halyk Bank - ****2341", default: true },
    { id: 2, type: "Wallet", label: "Solana Address - ****5kL2", default: false },
  ];

  const withdrawalHistory = userData?.withdrawalHistory || [
    { id: 1, amount: "10,000", method: "Bank Account", date: "2024-11-10", status: "Completed" },
    { id: 2, amount: "15,000", method: "Solana Wallet", date: "2024-11-05", status: "Completed" },
    { id: 3, amount: "8,500", method: "Bank Account", date: "2024-10-30", status: "Completed" },
  ];

  const solanaAddress = userData?.solanaAddress || "5kL2vNjX8mQpRs7tJwYzF9UaB3cDeFgHi4JoKlMnOp";
  
  const [showWithdrawModal, setShowWithdrawModal] = useState(false)

  return (
    <div className="space-y-6">
      {/* Balance Card */}
      <div className="p-8 rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20 border border-border">
        <div className="space-y-6">
          <div>
            <p className="text-sm text-secondary mb-2">Your KZTE Balance</p>
            <p className="text-5xl font-bold">{kzteBalance.toLocaleString()} KZTE</p>
            <p className="text-sm text-secondary mt-2">≈ ${kzteBalance.toLocaleString()} USD</p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setShowWithdrawModal(true)}
              className="px-6 py-3 rounded-lg bg-black text-background font-semibold hover:shadow-lg transition flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Withdraw to Bank
            </button>
            <button className="px-6 py-3 rounded-lg border border-border text-foreground hover:border-primary transition flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Payment Method
            </button>
          </div>
        </div>
      </div>

      {/* Withdrawal Methods */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Linked Accounts</h3>
        {withdrawalMethods.map((method) => (
          <div
            key={method.id}
            className="p-4 rounded-lg bg-card border border-border flex items-center justify-between"
          >
            <div>
              <p className="font-medium">{method.type}</p>
              <p className="text-sm text-secondary">{method.label}</p>
            </div>
            <div className="flex items-center gap-3">
              {method.default && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary">Default</span>
              )}
              <button className="p-2 hover:bg-background rounded-lg transition">
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Withdrawal History */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg">Withdrawal History</h3>
          <button className="text-primary text-sm hover:underline">View All →</button>
        </div>
        <div className="space-y-3">
          {withdrawalHistory.map((withdrawal) => (
            <div
              key={withdrawal.id}
              className="p-4 rounded-lg bg-card border border-border flex items-center justify-between"
            >
              <div>
                <p className="font-medium">Withdraw {withdrawal.amount} KZTE</p>
                <p className="text-sm text-secondary">
                  {withdrawal.method} • {withdrawal.date}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400">
                  {withdrawal.status}
                </span>
                <button className="p-2 hover:bg-background rounded-lg transition">
                  <ExternalLink className="w-4 h-4 text-secondary" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Wallet Info */}
      <div className="p-6 rounded-xl bg-background border border-border">
        <h3 className="font-semibold mb-3">Your Solana Wallet Address</h3>
        <div className="flex items-center gap-2 bg-card p-4 rounded-lg">
          <code className="text-sm text-primary flex-1 break-all">{solanaAddress}</code>
          <button className="p-2 hover:bg-background rounded-lg transition flex-shrink-0">
            <Copy className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-secondary mt-3">
          Use this address to receive KZTE payments directly from clients or convert crypto to your wallet.
        </p>
      </div>
    </div>
  )
}
