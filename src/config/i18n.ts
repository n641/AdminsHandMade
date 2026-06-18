import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import enCommon from '@/locales/en/common.json'
import enAuth from '@/locales/en/auth.json'
import enSuperAdmin from '@/locales/en/superAdmin.json'
import enProvider from '@/locales/en/provider.json'
import arCommon from '@/locales/ar/common.json'
import arAuth from '@/locales/ar/auth.json'
import arSuperAdmin from '@/locales/ar/superAdmin.json'
import arProvider from '@/locales/ar/provider.json'

export const SUPPORTED_LANGUAGES = ['en', 'ar'] as const
export type Language = (typeof SUPPORTED_LANGUAGES)[number]

const RTL_LANGUAGES = new Set<Language>(['ar'])

export const resources = {
  en: { common: enCommon, auth: enAuth, superAdmin: enSuperAdmin, provider: enProvider },
  ar: { common: arCommon, auth: arAuth, superAdmin: arSuperAdmin, provider: arProvider },
} as const

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: SUPPORTED_LANGUAGES,
    defaultNS: 'common',
    ns: ['common', 'auth', 'superAdmin', 'provider'],
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
    interpolation: { escapeValue: false },
  })

/** Apply `dir`/`lang` to <html> so layout, logical CSS and fonts react to language. */
export function applyDocumentDirection(language: string) {
  const base = (language.split('-')[0] as Language) || 'en'
  const dir = RTL_LANGUAGES.has(base) ? 'rtl' : 'ltr'
  document.documentElement.lang = base
  document.documentElement.dir = dir
}

export async function toggleLanguage() {
  const next: Language = i18n.language.startsWith('ar') ? 'en' : 'ar'
  await i18n.changeLanguage(next)
}

// Keep <html> in sync on boot and on every change.
applyDocumentDirection(i18n.language)
i18n.on('languageChanged', applyDocumentDirection)

export default i18n
