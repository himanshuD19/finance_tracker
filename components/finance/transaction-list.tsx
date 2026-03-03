"use client"

import { useMemo, useState } from "react"
import { format } from "date-fns"
import {
  ArrowDownRight,
  ArrowUpRight,
  Trash2,
  Search,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Transaction } from "@/lib/finance-types"
import { CATEGORY_COLORS } from "@/lib/finance-types"

interface TransactionListProps {
  transactions: Transaction[]
  onDelete: (id: string) => void
}

export function TransactionList({ transactions, onDelete }: TransactionListProps) {
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      const matchSearch =
        !search ||
        t.description.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase())
      const matchType = typeFilter === "all" || t.type === typeFilter
      return matchSearch && matchType
    })
  }, [transactions, search, typeFilter])

  return (
    <Card className="border-border/50">
      <CardHeader>
        <CardTitle className="text-lg">Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {/* Filters */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full sm:w-[140px] cursor-pointer">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expenses</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Transaction List */}
        <div className="flex flex-col gap-2">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="size-12 rounded-xl bg-muted flex items-center justify-center mb-3">
                <Search className="size-5 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-sm">
                {transactions.length === 0
                  ? "No transactions yet. Add your first one!"
                  : "No transactions match your filters."}
              </p>
            </div>
          ) : (
            filtered.slice(0, 50).map((t) => (
              <div
                key={t.id}
                className="group flex items-center gap-3 rounded-lg border border-border/50 bg-secondary/30 px-4 py-3 transition-all duration-200 hover:border-border hover:bg-secondary/50"
              >
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${
                    t.type === "income" ? "bg-success/10" : "bg-destructive/10"
                  }`}
                >
                  {t.type === "income" ? (
                    <ArrowUpRight className="size-5 text-success" />
                  ) : (
                    <ArrowDownRight className="size-5 text-destructive" />
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-0.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium truncate text-foreground">
                      {t.description || t.category}
                    </span>
                    <Badge
                      variant="outline"
                      className="shrink-0 text-xs"
                      style={{
                        borderColor: CATEGORY_COLORS[t.category] || "#64748b",
                        color: CATEGORY_COLORS[t.category] || "#64748b",
                      }}
                    >
                      {t.category}
                    </Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {format(new Date(t.date), "MMM dd, yyyy")}
                  </span>
                </div>
                <span
                  className={`text-sm font-bold tabular-nums whitespace-nowrap ${
                    t.type === "income" ? "text-success" : "text-destructive"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}$
                  {t.amount.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive cursor-pointer"
                  onClick={() => onDelete(t.id)}
                  aria-label={`Delete transaction: ${t.description || t.category}`}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
