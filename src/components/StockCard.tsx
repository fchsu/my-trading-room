import { useTranslations } from 'next-intl'

import { TrendingDown, TrendingUp } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { StockCardData } from '@/types'

interface StockCardProps {
  data: StockCardData
  onClick: (symbol: string) => void
}

export function StockCard({ data, onClick }: StockCardProps) {
  const t = useTranslations('common')
  const isPositive = data.change >= 0

  // Handle keyboard events for accessibility
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onClick(data.symbol)
    }
  }

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={t('viewSymbolChart', { symbol: data.symbol, name: data.name })}
      className="group bg-card text-card-foreground hover:bg-accent/50 focus-visible:outline-primary cursor-pointer rounded-lg border shadow-sm outline-offset-2 transition-all hover:shadow-md focus-visible:outline-2"
      onClick={() => onClick(data.symbol)}
      onKeyDown={handleKeyDown}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{data.symbol}</CardTitle>
        <div
          className={cn(
            'flex items-center gap-1 text-sm font-bold',
            isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400',
          )}
        >
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          {isPositive ? '+' : ''}
          {data.change.toFixed(2)}%
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{data.price.toFixed(2)}</div>
        <div className="mt-2 flex flex-wrap gap-1">
          <p className="text-muted-foreground mb-1 w-full text-xs">
            {t('volume')}: {data.volumeStr}
          </p>
          {data.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="h-5 px-1 py-0 text-[10px]">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </article>
  )
}
