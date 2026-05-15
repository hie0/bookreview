import type { Book } from '@/lib/types'
import { StarRating } from './star-rating'

interface RecentBookCardProps {
  book: Book
  onClick: (book: Book) => void
}

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })
}

export function RecentBookCard({ book, onClick }: RecentBookCardProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(book)}
      className="w-full text-left bg-card rounded-2xl border border-border p-5 hover:border-sage hover:shadow-sm transition-all duration-200 group"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground text-base leading-snug truncate group-hover:text-sage transition-colors">
            {book.title}
          </h3>
          <p className="text-sm text-muted-foreground mt-0.5">{book.author}</p>
        </div>
        <div className="flex-shrink-0">
          <StarRating value={book.rating} readonly size="sm" />
        </div>
      </div>

      {book.memo && (
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {book.memo}
        </p>
      )}

      <p className="mt-3 text-xs text-muted-foreground">
        {formatDate(book.read_date)} 읽음
      </p>
    </button>
  )
}
