'use client'

import { useParams } from 'next/navigation'

import { AppLocale, routing, usePathname, useRouter } from '@/i18n/routing'

const languages = [
  { code: 'en-US', name: 'English', flag: '🇺🇸' },
  { code: 'zh-TW', name: '繁體中文', flag: '🇹🇼' },
  { code: 'ja-JP', name: '日本語', flag: '🇯🇵' },
]

export function LocaleSwitcher() {
  const pathname = usePathname()
  const router = useRouter()
  const params = useParams()

  const currentLocale = (params.locale as string) || routing.defaultLocale

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLocale = e.target.value as AppLocale
    router.replace(pathname, { locale: newLocale })
  }

  return (
    <div className="flex items-center gap-2">
      <select
        value={currentLocale}
        onChange={handleLanguageChange}
        className="bg-background hover:bg-accent focus:ring-primary cursor-pointer rounded-md border px-3 py-1.5 text-sm font-medium transition-colors outline-none focus:ring-2"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.flag} {lang.name}
          </option>
        ))}
      </select>
    </div>
  )
}
