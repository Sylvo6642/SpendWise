export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'AED'

export interface Profile {
  id: string
  currency: CurrencyCode
  full_name: string | null
  onboarded: boolean
  created_at: string
}

export interface Category {
  id: string
  user_id: string
  name: string
  icon: string
  color: string
  budget_limit: number | null
  created_at: string
}

export interface Expense {
  id: string
  user_id: string
  category_id: string | null
  amount: number
  note: string | null
  date: string
  created_at: string
}

export type ExpenseInsert = Omit<Expense, 'id' | 'user_id' | 'created_at'> & {
  user_id?: string
}

export type CategoryInsert = Omit<Category, 'id' | 'user_id' | 'created_at'> & {
  user_id?: string
}

// Minimal Database type for supabase-js generic
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile
        Insert: Partial<Profile> & { id: string }
        Update: Partial<Profile>
      }
      categories: {
        Row: Category
        Insert: CategoryInsert
        Update: Partial<Category>
      }
      expenses: {
        Row: Expense
        Insert: ExpenseInsert
        Update: Partial<Expense>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}

export interface ExpenseWithCategory extends Expense {
  category: Pick<Category, 'id' | 'name' | 'icon' | 'color'> | null
}
