"use client"

import { Wallet } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="flex items-center gap-3 mb-2">
      <div className="flex size-10 items-center justify-center rounded-xl bg-primary/15">
        <Wallet className="size-5 text-primary" />
      </div>
      <div className="flex flex-col">
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          FinFlow
        </h1>
        <p className="text-xs text-muted-foreground">
          Personal Finance Tracker
        </p>
      </div>
    </header>
  )
}
