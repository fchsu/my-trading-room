import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { StockCard } from '@/components/StockCard'
import { renderWithIntl } from '@/test-utils'
import { StockCardData } from '@/types'

const mockData: StockCardData = {
  symbol: 'AAPL',
  name: 'Apple Inc.',
  price: 150.5,
  change: 2.5,
  volumeStr: '50M',
  tags: ['Broken Bottom'],
}

describe('StockCard Component', () => {
  it('renders stock information correctly', () => {
    // renderWithIntl wraps with NextIntlClientProvider
    renderWithIntl(<StockCard data={mockData} onClick={vi.fn()} />)

    expect(screen.getByText('AAPL')).toBeInTheDocument()
    expect(screen.getByText('150.50')).toBeInTheDocument()
    expect(screen.getByText('+2.50%')).toBeInTheDocument()
    expect(screen.getByText('Vol: 50M')).toBeInTheDocument()
  })

  it('renders tags', () => {
    renderWithIntl(<StockCard data={mockData} onClick={vi.fn()} />)
    expect(screen.getByText('Broken Bottom')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn()
    renderWithIntl(<StockCard data={mockData} onClick={handleClick} />)

    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledWith('AAPL')
  })

  it('displays red color for negative change', () => {
    const negativeData = { ...mockData, change: -1.5 }
    renderWithIntl(<StockCard data={negativeData} onClick={vi.fn()} />)

    const changeText = screen.getByText('-1.50%')
    expect(changeText).toHaveClass('text-red-600')
  })

  it('displays green color for positive change', () => {
    renderWithIntl(<StockCard data={mockData} onClick={vi.fn()} />)

    const changeText = screen.getByText('+2.50%')
    expect(changeText).toHaveClass('text-green-600')
  })
})
