"use client"

import { useState } from "react"
import { Plus, Edit2, Trash2, Copy } from "lucide-react"

const employees = [
  { id: 1, name: "John Doe", role: "Senior Developer", department: "Engineering", salary: "5,000", status: "Active" },
  { id: 2, name: "Jane Smith", role: "Product Designer", department: "Design", salary: "5,500", status: "Active" },
  { id: 3, name: "Alex Chen", role: "Sales Manager", department: "Sales", salary: "4,800", status: "Active" },
  {
    id: 4,
    name: "Maria Garcia",
    role: "Operations Lead",
    department: "Operations",
    salary: "5,200",
    status: "Inactive",
  },
]

export default function TeamManagement() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Team Management</h2>
          <p className="text-[#8f908f]">Manage your team members and their payroll</p>
        </div>
        <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-accent text-background font-semibold hover:shadow-lg transition flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Employee
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search employees..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition placeholder:text-[#8f908f]"
      />

      {/* Employee Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-1 gap-4">
        {filteredEmployees.map((emp) => (
          <div key={emp.id} className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg">{emp.name}</h3>
                <p className="text-sm text-[#8f908f]">{emp.role}</p>
              </div>
              <div
                className={`px-3 py-1 rounded-full text-xs font-semibold ${emp.status === "Active" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}
              >
                {emp.status}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-y border-border">
              <div>
                <p className="text-xs text-[#8f908f] mb-1">Department</p>
                <p className="font-semibold">{emp.department}</p>
              </div>
              <div>
                <p className="text-xs text-[#8f908f] mb-1">Monthly Salary</p>
                <p className="font-semibold">{emp.salary} KZTE</p>
              </div>
              <div>
                <p className="text-xs text-[#8f908f] mb-1">Status</p>
                <button className="text-primary text-sm hover:underline flex items-center gap-1">
                  <Copy className="w-3 h-3" />
                  View
                </button>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-3 py-2 rounded-lg border border-border text-foreground hover:border-primary hover:bg-primary/10 transition flex items-center justify-center gap-2">
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
              <button className="flex-1 px-3 py-2 rounded-lg border border-border text-foreground hover:border-red-500 hover:bg-red-500/10 transition flex items-center justify-center gap-2">
                <Trash2 className="w-4 h-4" />
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
