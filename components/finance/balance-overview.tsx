"use client"

import { useMemo } from "react"
import {
  ArrowDownRight,
  ArrowUpRight,
  Wallet,
  TrendingUp,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { Transaction } from "@/lib/finance-types"

interface BalanceOverviewProps {
  transactions: Transaction[]
}

export function BalanceOverview({ transactions }: BalanceOverviewProps) {
  const stats = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((acc, t) => acc + t.amount, 0)
    const totalExpense = transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => acc + t.amount, 0)
    const balance = totalIncome - totalExpense
    const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100) : 0

    return { totalIncome, totalExpense, balance, savingsRate }
  }, [transactions])

  const cards = [
    {
      label: "Total Balance",
      value: stats.balance,
      icon: Wallet,
      color: "text-primary",
      bgColor: "bg-primary/10",
      prefix: stats.balance >= 0 ? "$" : "-$",
      displayValue: Math.abs(stats.balance),
    },
    {
      label: "Total Income",
      value: stats.totalIncome,
      icon: ArrowUpRight,
      color: "text-success",
      bgColor: "bg-success/10",
      prefix: "$",
      displayValue: stats.totalIncome,
    },
    {
      label: "Total Expenses",
      value: stats.totalExpense,
      icon: ArrowDownRight,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      prefix: "$",
      displayValue: stats.totalExpense,
    },
    {
      label: "Savings Rate",
      value: stats.savingsRate,
      icon: TrendingUp,
      color: stats.savingsRate >= 0 ? "text-success" : "text-destructive",
      bgColor: stats.savingsRate >= 0 ? "bg-success/10" : "bg-destructive/10",
      prefix: "",
      displayValue: stats.savingsRate,
      suffix: "%",
      isPercent: true,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card
          key={card.label}
          className="group border-border/50 hover:border-border transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
        >
          <CardContent className="flex items-center gap-4 pt-0">
            <div
              className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${card.bgColor} transition-transform duration-300 group-hover:scale-110`}
            >
              <card.icon className={`size-6 ${card.color}`} />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-sm text-muted-foreground">{card.label}</span>
              <span className={`text-2xl font-bold tracking-tight ${card.color}`}>
                {card.prefix}
                {card.isPercent
                  ? card.displayValue.toFixed(1)
                  : card.displayValue.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                {card.suffix || ""}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
