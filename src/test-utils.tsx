import React, { ReactNode } from 'react'

import { NextIntlClientProvider } from 'next-intl'

import { RenderOptions, render } from '@testing-library/react'

// Import your messages
// We use 'require' to avoid async imports in tests or simply mock them
import enMessages from '../messages/en-US.json'

const messages = enMessages

const Wrapper = ({ children }: { children: ReactNode }) => (
  <NextIntlClientProvider locale="en-US" messages={messages}>
    {children}
  </NextIntlClientProvider>
)

function renderWithIntl(ui: ReactNode, options?: RenderOptions) {
  return render(ui, { wrapper: Wrapper, ...options })
}

export * from '@testing-library/react'
export { renderWithIntl }
