'use client'

import { useEffect, useRef } from 'react'

import { useTranslations } from 'next-intl'

import { Chart, KLineData, LineType, dispose, init } from 'klinecharts'

import { generateMockKLines } from '@/lib/mockData'
import { analyzeStock } from '@/lib/strategy/brokenBottom'

interface KLineWrapperProps {
  symbol: string
  // For Phase 2, we might not pass real data yet, but let's allow it
  initialData?: KLineData[]
}

// TODO: The data should be updated in the real-time by the Binance WebSocket
// TODO: The kline should be re-rendered when the window is resized
/**
 * KLine Chart Wrapper
 *
 * Implemented with klinecharts v9.8.12. Handles 2B pattern (Broken Bottom) visualization,
 * responsive resizing, and custom overlays.
 */
export function KLineWrapper({ symbol, initialData }: KLineWrapperProps) {
  const t = useTranslations('common')
  const chartContainerRef = useRef<HTMLDivElement>(null)
  const chartInstanceRef = useRef<Chart | null>(null)

  // Chart init and resize observer setup
  useEffect(() => {
    const container = chartContainerRef.current
    if (!container) return

    const chart = init(container)
    chartInstanceRef.current = chart

    const resizeObserver = new ResizeObserver(() => {
      chart?.resize()
    })
    resizeObserver.observe(container)

    return () => {
      resizeObserver.disconnect()
      dispose(container)
    }
  }, [])

  // Update data and draw overlays when symbol/data changes
  useEffect(() => {
    if (!chartInstanceRef.current) return

    const dataList = initialData || generateMockKLines(symbol)
    chartInstanceRef.current.applyNewData(dataList)

    // 2B Pattern logic and visualization
    const result = analyzeStock(symbol, dataList)

    if (result.matched && result.debugInfo) {
      const { pivots, p1_support } = result.debugInfo
      const p1 = pivots[1]

      // Clear old overlays to prevent duplicates
      chartInstanceRef.current.removeOverlay({ id: 'p1_support_line' })

      // Draw P1 support line (Yellow solid)
      chartInstanceRef.current.createOverlay({
        id: 'p1_support_line',
        name: 'horizontalStraightLine',
        lock: true,
        points: [{ timestamp: p1.timestamp, value: p1_support }],
        styles: {
          line: {
            color: '#FAC858',
            size: 2,
            style: LineType.Solid,
          },
        },
      })
    }
  }, [symbol, initialData])

  return (
    <div className="bg-background h-full min-h-[400px] w-full">
      <div
        ref={chartContainerRef}
        className="h-full w-full"
        role="img"
        aria-label={t('chartAriaLabel', { symbol })}
      />
    </div>
  )
}
