import { getFormatter, getTranslations } from 'next-intl/server'

import { LocaleSwitcher } from '@/components/LocaleSwitcher'
import { ScreenerGrid } from '@/components/ScreenerGrid'
import { supabase } from '@/lib/supabase'
import { formatVolume } from '@/lib/utils'
import { StockCardData } from '@/types'

export const revalidate = 60

/**
 * DB Row Type for Daily Analysis joined with Tickers
 */
type AnalysisWithTicker = {
  ticker: string
  close_price: number
  change_percent: number
  volume: number
  strategy_tags: string[] | null
  tickers: {
    name: string
  } | null
}

export default async function Home() {
  const t = await getTranslations('common')
  const format = await getFormatter()

  // Use UTC date for DB query to ensure consistency
  const now = new Date()
  const todayStr = now.toISOString().split('T')[0]

  const { data, error } = await supabase
    .from('daily_analysis')
    .select(
      `
      ticker,
      close_price,
      change_percent,
      volume,
      strategy_tags,
      tickers (
        name
      )
    `,
    )
    .eq('date', todayStr)
    .order('change_percent', { ascending: false })

  if (error) {
    console.error('Fetch error:', error)
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="font-medium text-red-500">{t('failedToLoad')}</div>
      </main>
    )
  }

  // Cleaner cast if your schema isn't fully generated
  const typedData = data as unknown as AnalysisWithTicker[] | null
  const items: StockCardData[] = (typedData || [])
    .filter((row) => row.strategy_tags && row.strategy_tags.length > 0)
    .map((row) => ({
      symbol: row.ticker,
      name: row.tickers?.name || t('unknown'),
      price: row.close_price,
      change: row.change_percent,
      volumeStr: formatVolume(row.volume),
      tags: row.strategy_tags || [],
    }))

  return (
    <main className="container mx-auto py-8">
      <header className="mb-8 flex flex-col gap-4 px-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('title')}</h1>
          <p className="text-muted-foreground mt-2">{t('description')}</p>
        </div>
        <LocaleSwitcher />
      </header>

      {items.length === 0 ? (
        <div className="text-muted-foreground px-4 py-20 text-center">
          {t('noData', {
            date: format.dateTime(now, { dateStyle: 'long' }),
          })}{' '}
          <br />
          <span className="mt-2 block text-sm">
            {t.rich('seedHint', {
              command: (chunks) => (
                <code className="bg-muted text-primary rounded px-1.5 py-0.5 font-mono">
                  {chunks}
                </code>
              ),
              val: 'pnpm exec jiti scripts/seed.ts',
            })}
          </span>
        </div>
      ) : (
        <ScreenerGrid items={items} />
      )}
    </main>
  )
}
