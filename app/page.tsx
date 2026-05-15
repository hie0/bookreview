'use client'

import { useState, useCallback, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import type { ActiveView, Book, BookFormData } from '@/lib/types'
import { AppNavbar } from '@/components/app-navbar'
import { Dashboard } from '@/components/dashboard'
import { BookList } from '@/components/book-list'
import { BookFormModal } from '@/components/book-form-modal'
import { BookDetailPanel } from '@/components/book-detail-panel'
import { toast } from 'sonner'

export default function Home() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeView, setActiveView] = useState<ActiveView>('dashboard')

  // Modal / panel state
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingBook, setEditingBook] = useState<Book | null>(null)
  const [detailBook, setDetailBook] = useState<Book | null>(null)

  // ── Data Fetching ────────────────────────────────────────

  const fetchBooks = useCallback(async () => {
    setIsLoading(true)
    const { data, error } = await supabase
      .from('books')
      .select('*')
      .order('read_date', { ascending: false })

    if (error) {
      toast.error('데이터를 불러오지 못했습니다.')
      console.error(error)
    } else {
      setBooks(data || [])
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    fetchBooks()
  }, [fetchBooks])

  // ── Handlers ─────────────────────────────────────────────

  const handleOpenAdd = useCallback(() => {
    setEditingBook(null)
    setDetailBook(null)
    setIsFormOpen(true)
  }, [])

  const handleOpenEdit = useCallback((book: Book) => {
    setDetailBook(null)
    setEditingBook(book)
    setIsFormOpen(true)
  }, [])

  const handleBookClick = useCallback((book: Book) => {
    setDetailBook(book)
  }, [])

  const handleFormSubmit = useCallback(
    async (data: BookFormData) => {
      if (editingBook) {
        // Update
        const { error } = await supabase
          .from('books')
          .update(data)
          .eq('id', editingBook.id)

        if (error) {
          toast.error('수정에 실패했습니다.')
        } else {
          toast.success('수정되었습니다.')
          fetchBooks()
        }
      } else {
        // Create
        const { error } = await supabase
          .from('books')
          .insert([data])

        if (error) {
          toast.error('저장에 실패했습니다.')
        } else {
          toast.success('저장되었습니다.')
          fetchBooks()
        }
      }
      setIsFormOpen(false)
      setEditingBook(null)
    },
    [editingBook, fetchBooks],
  )

  const handleDelete = useCallback(async (id: string) => {
    const { error } = await supabase
      .from('books')
      .delete()
      .eq('id', id)

    if (error) {
      toast.error('삭제에 실패했습니다.')
    } else {
      toast.success('삭제되었습니다.')
      fetchBooks()
      setDetailBook(null)
    }
  }, [fetchBooks])

  const handleDetailDelete = useCallback(
    (id: string) => {
      handleDelete(id)
    },
    [handleDelete],
  )

  // ── Render ────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-background">
      <AppNavbar activeView={activeView} onViewChange={setActiveView} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-muted-foreground animate-pulse text-sm">기록을 불러오는 중...</p>
          </div>
        ) : activeView === 'dashboard' ? (
          <Dashboard
            books={books}
            onBookClick={handleBookClick}
            onAddBook={handleOpenAdd}
          />
        ) : (
          <BookList
            books={books}
            onEdit={handleOpenEdit}
            onDelete={handleDelete}
            onAdd={handleOpenAdd}
          />
        )}
      </main>

      {/* Add / Edit modal */}
      <BookFormModal
        isOpen={isFormOpen}
        book={editingBook}
        onClose={() => {
          setIsFormOpen(false)
          setEditingBook(null)
        }}
        onSubmit={handleFormSubmit}
      />

      {/* Book detail panel */}
      <BookDetailPanel
        book={detailBook}
        onClose={() => setDetailBook(null)}
        onEdit={handleOpenEdit}
        onDelete={handleDetailDelete}
      />
    </div>
  )
}
