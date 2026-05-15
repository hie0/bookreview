// Mirrors the Supabase `books` table schema
export interface Book {
  id: string
  title: string
  author: string
  category: string
  rating: number // 1–5
  memo: string
  read_date: string // ISO date string e.g. "2024-03-15"
  created_at?: string
}

export type BookFormData = Omit<Book, 'id' | 'created_at'>

export type ActiveView = 'dashboard' | 'list'
