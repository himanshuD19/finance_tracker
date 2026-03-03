"use client"

import { useMemo } from "react"
import { Pie } from "react-chartjs-2"
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Transaction } from "@/lib/finance-types"
import { CATEGORY_COLORS } from "@/lib/finance-types"

ChartJS.register(ArcElement, Tooltip, Legend)

interface ExpenseChartProps {
  transactions: Transaction[]
}

export function ExpenseChart({ transactions }: ExpenseChartProps) {
  const chartData = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense")
    const categoryTotals: Record<string, number> = {}

    expenses.forEach((t) => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount
    })

    const labels = Object.keys(categoryTotals)
    const data = Object.values(categoryTotals)
    const backgroundColor = labels.map(
      (label) => CATEGORY_COLORS[label] || "#64748b"
    )

    return {
      labels,
      datasets: [
        {
          data,
          backgroundColor,
          borderColor: "transparent",
          borderWidth: 0,
          hoverBorderColor: "rgba(255,255,255,0.3)",
          hoverBorderWidth: 2,
          hoverOffset: 8,
        },
      ],
    }
  }, [transactions])

  const totalExpenses = useMemo(
    () =>
      transactions
        .filter((t) => t.type === "expense")
        .reduce((a, t) => a + t.amount, 0),
    [transactions]
  )

  const hasExpenses = chartData.labels.length > 0

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Expense Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        {!hasExpenses ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="size-20 rounded-full bg-muted/50 flex items-center justify-center mb-3">
              <div className="size-12 rounded-full bg-muted flex items-center justify-center">
                <span className="text-muted-foreground text-lg">$</span>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              No expense data yet.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="mx-auto w-full max-w-[260px]">
              <Pie
                data={chartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: true,
                  plugins: {
                    legend: {
                      display: false,
                    },
                    tooltip: {
                      backgroundColor: "rgba(15, 23, 42, 0.95)",
                      titleColor: "#e2e8f0",
                      bodyColor: "#e2e8f0",
                      borderColor: "rgba(148, 163, 184, 0.2)",
                      borderWidth: 1,
                      cornerRadius: 8,
                      padding: 12,
                      callbacks: {
                        label: (ctx) => {
                          const value = ctx.parsed
                          const pct = ((value / totalExpenses) * 100).toFixed(1)
                          return ` $${value.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                          })} (${pct}%)`
                        },
                      },
                    },
                  },
                }}
              />
            </div>
            {/* Legend */}
            <div className="flex flex-col gap-2">
              {chartData.labels.map((label, i) => {
                const value = chartData.datasets[0].data[i]
                const pct = ((value / totalExpenses) * 100).toFixed(1)
                return (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-secondary/50"
                  >
                    <div
                      className="size-3 shrink-0 rounded-full"
                      style={{
                        backgroundColor:
                          chartData.datasets[0].backgroundColor[i],
                      }}
                    />
                    <span className="flex-1 text-sm text-foreground">{label}</span>
                    <span className="text-sm font-medium tabular-nums text-muted-foreground">
                      {pct}%
                    </span>
                    <span className="text-sm font-bold tabular-nums text-foreground">
                      ${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
