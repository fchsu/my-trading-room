import { createNavigation } from 'next-intl/navigation'
import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en-US', 'zh-TW', 'ja-JP'],

  // Used when no locale matches
  defaultLocale: 'en-US',
  localePrefix: 'as-needed',
})

export type AppLocale = (typeof routing.locales)[number]

// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing)
