"use client"

import { useState, useEffect, useCallback } from "react"
import { DashboardHeader } from "./dashboard-header"
import { BalanceOverview } from "./balance-overview"
import { AddTransaction } from "./add-transaction"
import { TransactionList } from "./transaction-list"
import { ExpenseChart } from "./expense-chart"
import { MonthlySummary } from "./monthly-summary"
import {
  getTransactions,
  addTransaction as addTx,
  deleteTransaction as deleteTx,
  generateId,
} from "@/lib/finance-storage"
import type { Transaction, TransactionType } from "@/lib/finance-types"

export function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setTransactions(getTransactions())
    setMounted(true)
  }, [])

  const handleAdd = useCallback(
    (data: {
      type: TransactionType
      amount: number
      category: string
      description: string
      date: string
    }) => {
      const newTx: Transaction = {
        id: generateId(),
        ...data,
        createdAt: new Date().toISOString(),
      }
      const updated = addTx(newTx)
      setTransactions(updated)
    },
    []
  )

  const handleDelete = useCallback((id: string) => {
    const updated = deleteTx(id)
    setTransactions(updated)
  }, [])

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="size-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <span className="text-sm text-muted-foreground">Loading...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <DashboardHeader />
          <AddTransaction onAdd={handleAdd} />
        </div>

        {/* Balance Overview */}
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <BalanceOverview transactions={transactions} />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left: Transaction List */}
          <div className="lg:col-span-2 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
            <TransactionList
              transactions={transactions}
              onDelete={handleDelete}
            />
          </div>

          {/* Right: Charts & Summary */}
          <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            <ExpenseChart transactions={transactions} />
            <MonthlySummary transactions={transactions} />
          </div>
        </div>
      </div>
    </div>
  )
}
