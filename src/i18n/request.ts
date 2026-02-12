import { getRequestConfig } from 'next-intl/server'
import { headers } from 'next/headers'

import { routing } from './routing'

export default getRequestConfig(async ({ requestLocale }) => {
  // This typically corresponds to the `[locale]` segment
  let locale = await requestLocale

  // Ensure that a valid locale is used
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale
  }

  // Attempt to get user timezone from headers (works on Vercel and some proxies)
  const userHeaders = await headers()
  const timeZone = userHeaders.get('x-vercel-ip-timezone') || 'UTC'

  return {
    locale,
    timeZone,
    messages: (await import(`../../messages/${locale}.json`)).default,
  }
})
