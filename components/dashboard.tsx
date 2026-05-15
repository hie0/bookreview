import type { Book } from '@/lib/types'
import { StatCard } from './stat-card'
import { RecentBookCard } from './recent-book-card'
import { StarRating } from './star-rating'

interface DashboardProps {
  books: Book[]
  onBookClick: (book: Book) => void
  onAddBook: () => void
}

function BookIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.966 8.966 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
    </svg>
  )
}

export function Dashboard({ books, onBookClick, onAddBook }: DashboardProps) {
  const totalBooks = books.length
  const avgRating = totalBooks > 0
    ? (books.reduce((sum, b) => sum + b.rating, 0) / totalBooks).toFixed(1)
    : '0.0'

  const thisYear = new Date().getFullYear()
  const booksThisYear = books.filter(
    (b) => new Date(b.read_date).getFullYear() === thisYear,
  ).length

  const recentBooks = [...books]
    .sort((a, b) => new Date(b.read_date).getTime() - new Date(a.read_date).getTime())
    .slice(0, 4)

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: books.filter((b) => b.rating === star).length,
  }))

  return (
    <div className="space-y-8">
      {/* Hero greeting */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground text-balance">
            나의 독서 기록
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            책 한 권이 사람을 바꾼다
          </p>
        </div>
        <button
          type="button"
          onClick={onAddBook}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          책 추가
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="읽은 책"
          value={`${totalBooks}권`}
          icon={<BookIcon />}
          description="전체 기간"
        />
        <StatCard
          label="평균 별점"
          value={avgRating}
          icon={<StarIcon />}
          description="5점 만점"
        />
        <StatCard
          label="올해 읽은 책"
          value={`${booksThisYear}권`}
          icon={<CalendarIcon />}
          description={`${thisYear}년`}
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent books */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-base font-semibold text-foreground">최근 읽은 책</h3>
          {recentBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recentBooks.map((book) => (
                <RecentBookCard key={book.id} book={book} onClick={onBookClick} />
              ))}
            </div>
          ) : (
            <div className="bg-card rounded-2xl border border-border p-10 text-center">
              <p className="text-muted-foreground text-sm">아직 기록된 책이 없어요.</p>
              <button
                type="button"
                onClick={onAddBook}
                className="mt-3 text-sm text-sage font-medium hover:underline"
              >
                첫 번째 책을 추가해보세요
              </button>
            </div>
          )}
        </div>

        {/* Rating distribution */}
        <div className="space-y-4">
          <h3 className="text-base font-semibold text-foreground">별점 분포</h3>
          <div className="bg-card rounded-2xl border border-border p-5 space-y-3">
            {ratingDistribution.map(({ star, count }) => {
              const pct = totalBooks > 0 ? Math.round((count / totalBooks) * 100) : 0
              return (
                <div key={star} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-20 flex-shrink-0">
                    <StarRating value={star} readonly size="sm" />
                  </div>
                  <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-star-gold h-2 rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground w-6 text-right">
                    {count}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Top rated */}
          {books.filter((b) => b.rating === 5).length > 0 && (
            <>
              <h3 className="text-base font-semibold text-foreground">최고 평점</h3>
              <div className="bg-card rounded-2xl border border-border p-5 space-y-3">
                {books
                  .filter((b) => b.rating === 5)
                  .slice(0, 3)
                  .map((book) => (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => onBookClick(book)}
                      className="w-full text-left hover:text-sage transition-colors"
                    >
                      <p className="text-sm font-medium text-foreground leading-snug truncate">{book.title}</p>
                      <p className="text-xs text-muted-foreground">{book.author}</p>
                    </button>
                  ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
