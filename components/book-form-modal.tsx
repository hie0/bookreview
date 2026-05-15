'use client'

import { useEffect, useState } from 'react'
import type { Book, BookFormData } from '@/lib/types'
import { StarRating } from './star-rating'

interface BookFormModalProps {
  isOpen: boolean
  book?: Book | null // if provided → edit mode
  onClose: () => void
  onSubmit: (data: BookFormData) => void
}

const CATEGORIES = [
  '소설',
  '로맨스',
  '순정',
  '드라마',
  '호러',
  '스릴러',
  'SF/판타지',
  '에세이',
  '자기계발',
  '경제/경영',
  '인문/사회',
  '과학',
  '기타',
]

const EMPTY_FORM: BookFormData = {
  title: '',
  author: '',
  category: '소설',
  rating: 0,
  memo: '',
  read_date: new Date().toISOString().slice(0, 10),
}

export function BookFormModal({ isOpen, book, onClose, onSubmit }: BookFormModalProps) {
  const [form, setForm] = useState<BookFormData>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof BookFormData, string>>>({})

  const isEditing = !!book

  // Sync form when modal opens
  useEffect(() => {
    if (isOpen) {
      setErrors({})
      if (book) {
        setForm({
          title: book.title,
          author: book.author,
          category: book.category || '소설',
          rating: book.rating,
          memo: book.memo,
          read_date: book.read_date,
        })
      } else {
        setForm(EMPTY_FORM)
      }
    }
  }, [isOpen, book])

  // Close on Escape
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  // Lock body scroll
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  function validate(): boolean {
    const newErrors: typeof errors = {}
    if (!form.title.trim()) newErrors.title = '제목을 입력해주세요'
    if (!form.author.trim()) newErrors.author = '저자를 입력해주세요'
    if (!form.rating) newErrors.rating = '별점을 선택해주세요'
    if (!form.read_date) newErrors.read_date = '읽은 날짜를 선택해주세요'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    onSubmit(form)
  }

  function setField<K extends keyof BookFormData>(key: K, value: BookFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal panel */}
      <div className="relative w-full sm:max-w-lg bg-card rounded-t-3xl sm:rounded-2xl shadow-xl border border-border overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 id="modal-title" className="text-lg font-semibold text-foreground">
            {isEditing ? '기록 수정' : '새 책 추가'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="닫기"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form body */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="px-6 py-6 space-y-5 max-h-[70vh] overflow-y-auto">

            {/* Title */}
            <div className="space-y-1.5">
              <label htmlFor="title" className="block text-sm font-medium text-foreground">
                책 제목 <span className="text-destructive" aria-hidden="true">*</span>
              </label>
              <input
                id="title"
                type="text"
                value={form.title}
                onChange={(e) => setField('title', e.target.value)}
                placeholder="책 제목을 입력하세요"
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                aria-describedby={errors.title ? 'title-error' : undefined}
              />
              {errors.title && (
                <p id="title-error" className="text-xs text-destructive">{errors.title}</p>
              )}
            </div>

            {/* Author */}
            <div className="space-y-1.5">
              <label htmlFor="author" className="block text-sm font-medium text-foreground">
                저자 <span className="text-destructive" aria-hidden="true">*</span>
              </label>
              <input
                id="author"
                type="text"
                value={form.author}
                onChange={(e) => setField('author', e.target.value)}
                placeholder="저자 이름을 입력하세요"
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                aria-describedby={errors.author ? 'author-error' : undefined}
              />
              {errors.author && (
                <p id="author-error" className="text-xs text-destructive">{errors.author}</p>
              )}
            </div>

            {/* Category */}
            <div className="space-y-1.5">
              <label htmlFor="category" className="block text-sm font-medium text-foreground">
                장르/카테고리 <span className="text-destructive" aria-hidden="true">*</span>
              </label>
              <select
                id="category"
                value={form.category}
                onChange={(e) => setField('category', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Read date */}
            <div className="space-y-1.5">
              <label htmlFor="read_date" className="block text-sm font-medium text-foreground">
                읽은 날짜 <span className="text-destructive" aria-hidden="true">*</span>
              </label>
              <input
                id="read_date"
                type="date"
                value={form.read_date}
                max={new Date().toISOString().slice(0, 10)}
                onChange={(e) => setField('read_date', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                aria-describedby={errors.read_date ? 'date-error' : undefined}
              />
              {errors.read_date && (
                <p id="date-error" className="text-xs text-destructive">{errors.read_date}</p>
              )}
            </div>

            {/* Rating */}
            <div className="space-y-1.5">
              <span className="block text-sm font-medium text-foreground">
                별점 <span className="text-destructive" aria-hidden="true">*</span>
              </span>
              <div className="flex items-center gap-3">
                <StarRating
                  value={form.rating}
                  onChange={(val) => setField('rating', val)}
                  size="lg"
                />
                {form.rating > 0 && (
                  <span className="text-sm text-muted-foreground">{form.rating}점</span>
                )}
              </div>
              {errors.rating && (
                <p className="text-xs text-destructive">{errors.rating}</p>
              )}
            </div>

            {/* Memo */}
            <div className="space-y-1.5">
              <label htmlFor="memo" className="block text-sm font-medium text-foreground">
                메모
              </label>
              <textarea
                id="memo"
                value={form.memo}
                onChange={(e) => setField('memo', e.target.value)}
                placeholder="이 책에 대한 생각이나 인상적인 구절을 적어보세요..."
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground leading-relaxed focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
              <p className="text-xs text-muted-foreground text-right">{form.memo.length}자</p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border bg-muted/30">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              {isEditing ? '수정 완료' : '기록 추가'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
