export type TransactionType = "income" | "expense"

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  category: string
  description: string
  date: string // ISO string
  createdAt: string // ISO string
}

export const INCOME_CATEGORIES = [
  "Salary",
  "Freelance",
  "Investment",
  "Business",
  "Rental",
  "Other",
] as const

export const EXPENSE_CATEGORIES = [
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Bills & Utilities",
  "Entertainment",
  "Health",
  "Education",
  "Travel",
  "Housing",
  "Other",
] as const

export const CATEGORY_COLORS: Record<string, string> = {
  "Salary": "#3b82f6",
  "Freelance": "#6366f1",
  "Investment": "#8b5cf6",
  "Business": "#a855f7",
  "Rental": "#d946ef",
  "Other": "#64748b",
  "Food & Dining": "#f97316",
  "Transportation": "#eab308",
  "Shopping": "#ec4899",
  "Bills & Utilities": "#ef4444",
  "Entertainment": "#a855f7",
  "Health": "#22c55e",
  "Education": "#3b82f6",
  "Travel": "#06b6d4",
  "Housing": "#f59e0b",
}
