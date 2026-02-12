'use client'

import { useState } from 'react'

import { useTranslations } from 'next-intl'

import { StockCard } from '@/components/StockCard'
import { KLineWrapper } from '@/components/charts/KLineWrapper'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { StockCardData } from '@/types'

interface ScreenerGridProps {
  items: StockCardData[]
}

export function ScreenerGrid({ items: stocks }: ScreenerGridProps) {
  const t = useTranslations('common')
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null)

  const selectedStock = stocks.find((s) => s.symbol === selectedSymbol)

  return (
    <section className="px-4 pb-12" aria-label={t('stockListLabel')}>
      <div
        className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        role="list"
      >
        {stocks.map((stock) => (
          <div key={stock.symbol} role="listitem">
            <StockCard data={stock} onClick={setSelectedSymbol} />
          </div>
        ))}
      </div>

      <Dialog open={!!selectedSymbol} onOpenChange={(open) => !open && setSelectedSymbol(null)}>
        <DialogContent className="flex h-[80vh] max-w-4xl flex-col p-4">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              {selectedStock?.name}
              <span className="text-muted-foreground text-sm font-normal">
                ({selectedStock?.symbol})
              </span>
            </DialogTitle>
            <DialogDescription>
              {t('dailyChart')} - {t('patternAnalysis')}
            </DialogDescription>
          </DialogHeader>

          <div className="bg-background mt-4 min-h-0 w-full flex-1 overflow-hidden rounded-lg border">
            {selectedSymbol && <KLineWrapper symbol={selectedSymbol} />}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
