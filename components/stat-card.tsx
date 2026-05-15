interface StatCardProps {
  label: string
  value: string | number
  icon: React.ReactNode
  description?: string
}

export function StatCard({ label, value, icon, description }: StatCardProps) {
  return (
    <div className="bg-card rounded-2xl border border-border p-6 flex items-start gap-4">
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-sage-light flex items-center justify-center text-sage">
        {icon}
      </div>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-3xl font-semibold text-foreground mt-0.5">{value}</p>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
      </div>
    </div>
  )
}
