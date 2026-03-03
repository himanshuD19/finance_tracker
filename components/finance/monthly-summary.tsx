"use client"

import { useMemo } from "react"
import { format, startOfMonth, endOfMonth, isWithinInterval } from "date-fns"
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Transaction } from "@/lib/finance-types"

interface MonthlySummaryProps {
  transactions: Transaction[]
}

export function MonthlySummary({ transactions }: MonthlySummaryProps) {
  const monthlyData = useMemo(() => {
    const now = new Date()
    const months: {
      label: string
      income: number
      expense: number
      net: number
    }[] = []

    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const start = startOfMonth(date)
      const end = endOfMonth(date)

      const monthTransactions = transactions.filter((t) =>
        isWithinInterval(new Date(t.date), { start, end })
      )

      const income = monthTransactions
        .filter((t) => t.type === "income")
        .reduce((a, t) => a + t.amount, 0)
      const expense = monthTransactions
        .filter((t) => t.type === "expense")
        .reduce((a, t) => a + t.amount, 0)

      months.push({
        label: format(date, "MMM yyyy"),
        income,
        expense,
        net: income - expense,
      })
    }

    return months
  }, [transactions])

  const currentMonth = monthlyData[monthlyData.length - 1]
  const previousMonth = monthlyData[monthlyData.length - 2]

  const incomeChange =
    previousMonth.income > 0
      ? ((currentMonth.income - previousMonth.income) / previousMonth.income) * 100
      : 0
  const expenseChange =
    previousMonth.expense > 0
      ? ((currentMonth.expense - previousMonth.expense) / previousMonth.expense) * 100
      : 0

  // Find the max value for the bar chart scale
  const maxVal = Math.max(
    ...monthlyData.map((m) => Math.max(m.income, m.expense)),
    1
  )

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Monthly Summary</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        {/* Current Month Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1 rounded-lg bg-success/5 border border-success/10 p-4">
            <div className="flex items-center gap-1.5">
              <ArrowUpRight className="size-4 text-success" />
              <span className="text-xs text-muted-foreground">Income</span>
            </div>
            <span className="text-xl font-bold text-success">
              $
              {currentMonth.income.toLocaleString("en-US", {
                minimumFractionDigits: 2,
              })}
            </span>
            {incomeChange !== 0 && (
              <span
                className={`text-xs flex items-center gap-0.5 ${
                  incomeChange > 0 ? "text-success" : "text-destructive"
                }`}
              >
                {incomeChange > 0 ? (
                  <TrendingUp className="size-3" />
                ) : (
                  <TrendingDown className="size-3" />
                )}
                {Math.abs(incomeChange).toFixed(1)}% vs last month
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1 rounded-lg bg-destructive/5 border border-destructive/10 p-4">
            <div className="flex items-center gap-1.5">
              <ArrowDownRight className="size-4 text-destructive" />
              <span className="text-xs text-muted-foreground">Expenses</span>
            </div>
            <span className="text-xl font-bold text-destructive">
              $
              {currentMonth.expense.toLocaleString("en-US", {
                minimumFractionDigits: 2,
              })}
            </span>
            {expenseChange !== 0 && (
              <span
                className={`text-xs flex items-center gap-0.5 ${
                  expenseChange < 0 ? "text-success" : "text-destructive"
                }`}
              >
                {expenseChange < 0 ? (
                  <TrendingDown className="size-3" />
                ) : (
                  <TrendingUp className="size-3" />
                )}
                {Math.abs(expenseChange).toFixed(1)}% vs last month
              </span>
            )}
          </div>
        </div>

        {/* Mini Bar Chart */}
        <div className="flex flex-col gap-3">
          <span className="text-xs text-muted-foreground font-medium">
            Last 6 Months
          </span>
          <div className="flex items-end gap-2 h-24">
            {monthlyData.map((month) => (
              <div key={month.label} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex gap-0.5 justify-center items-end h-16">
                  <div
                    className="w-[40%] rounded-t bg-success/70 transition-all duration-500"
                    style={{
                      height: `${Math.max((month.income / maxVal) * 100, 2)}%`,
                    }}
                  />
                  <div
                    className="w-[40%] rounded-t bg-destructive/70 transition-all duration-500"
                    style={{
                      height: `${Math.max((month.expense / maxVal) * 100, 2)}%`,
                    }}
                  />
                </div>
                <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                  {month.label.split(" ")[0]}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 justify-center">
            <div className="flex items-center gap-1.5">
              <div className="size-2.5 rounded-full bg-success/70" />
              <span className="text-xs text-muted-foreground">Income</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="size-2.5 rounded-full bg-destructive/70" />
              <span className="text-xs text-muted-foreground">Expenses</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
