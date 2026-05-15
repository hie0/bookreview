'use client'

import { useState } from 'react'
import type { Book } from '@/lib/types'
import { StarRating } from './star-rating'

interface BookListProps {
  books: Book[]
  onEdit: (book: Book) => void
  onDelete: (id: string) => void
  onAdd: () => void
}

type SortKey = 'read_date' | 'title' | 'rating'

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' })
}

export function BookList({ books, onEdit, onDelete, onAdd }: BookListProps) {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('전체')
  const [sortKey, setSortKey] = useState<SortKey>('read_date')
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null)

  const categories = ['전체', ...Array.from(new Set(books.map((b) => b.category || '기타')))]

  const filtered = books
    .filter((b) => {
      const matchesSearch =
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = categoryFilter === '전체' || (b.category || '기타') === categoryFilter
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      if (sortKey === 'read_date') return new Date(b.read_date).getTime() - new Date(a.read_date).getTime()
      if (sortKey === 'rating') return b.rating - a.rating
      return a.title.localeCompare(b.title, 'ko')
    })

  function handleDeleteClick(id: string) {
    setDeleteConfirmId(id)
  }

  function handleDeleteConfirm() {
    if (deleteConfirmId) {
      onDelete(deleteConfirmId)
      setDeleteConfirmId(null)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground text-balance">전체 도서 목록</h2>
          <p className="text-muted-foreground mt-1 text-sm">총 {books.length}권의 책을 기록했어요</p>
        </div>
        <button
          type="button"
          onClick={onAdd}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          책 추가
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <input
            type="search"
            placeholder="제목 또는 저자로 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            aria-label="장르 필터"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as SortKey)}
            className="px-4 py-2.5 rounded-xl border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            aria-label="정렬 기준"
          >
            <option value="read_date">최신순</option>
            <option value="rating">별점순</option>
            <option value="title">제목순</option>
          </select>
        </div>
      </div>

      {/* Book list */}
      {filtered.length === 0 ? (
        <div className="bg-card rounded-2xl border border-border p-12 text-center">
          <svg className="w-10 h-10 text-muted-foreground mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.966 8.966 0 00-6 2.292m0-14.25v14.25" />
          </svg>
          <p className="text-muted-foreground text-sm">
            {search ? '검색 결과가 없어요.' : '아직 기록된 책이 없어요.'}
          </p>
          {!search && (
            <button type="button" onClick={onAdd} className="mt-3 text-sm text-sage font-medium hover:underline">
              첫 번째 책을 추가해보세요
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((book) => (
            <div
              key={book.id}
              className="bg-card rounded-2xl border border-border p-5 hover:border-sage/50 transition-colors"
            >
              <div className="flex items-start gap-4">
                {/* Book spine accent */}
                <div className="flex-shrink-0 w-1 self-stretch rounded-full bg-sage-light" aria-hidden="true" />

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground text-base truncate">{book.title}</h3>
                        {book.category && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-sage-light text-sage border border-sage/20">
                            {book.category}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">{book.author}</p>
                    </div>
                    <div className="flex-shrink-0 flex flex-col items-end gap-1">
                      <StarRating value={book.rating} readonly size="sm" />
                      <span className="text-xs text-muted-foreground">{formatDate(book.read_date)}</span>
                    </div>
                  </div>

                  {book.memo && (
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {book.memo}
                    </p>
                  )}

                  {/* Actions */}
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(book)}
                      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-sage transition-colors px-3 py-1.5 rounded-lg hover:bg-sage-light"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                      </svg>
                      수정
                    </button>
                    {deleteConfirmId === book.id ? (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">정말 삭제할까요?</span>
                        <button
                          type="button"
                          onClick={handleDeleteConfirm}
                          className="text-xs text-destructive hover:underline font-medium"
                        >
                          삭제
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(null)}
                          className="text-xs text-muted-foreground hover:underline"
                        >
                          취소
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleDeleteClick(book.id)}
                        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-destructive transition-colors px-3 py-1.5 rounded-lg hover:bg-destructive/10"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                        삭제
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
