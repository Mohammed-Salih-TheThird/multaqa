
// src/i18n/ui.ts
// Every visible word in Multaqa lives here. Components never type text themselves.

export const ui = {
  en: {
    'site.name': 'Multaqa',
    'site.tagline': 'Places move differently here.',
    'site.description': "A digital map of Libya's history, culture and heritage.",

    'a11y.skipToContent': 'Skip to main content',

    'nav.label': 'Main navigation',
    'nav.map': 'Map',
    'nav.archive': 'Archive',
    'nav.about': 'About',

    'search.placeholder': 'Search places, stories, or people…',

    'map.placeholderTitle': 'The map will appear here',
    'map.placeholderText': 'We build the interactive map of Libya in the next steps.',

    'archive.title': 'Archive',
    'archive.intro':
      'Browse photos, videos and stories from across Libya. This page is a placeholder for now.',

    'about.title': 'About Multaqa',
    'about.intro':
      "Multaqa is a digital map of Libya's history, culture and heritage. Explore the places. Discover the stories. Preserve the heritage.",
  },
} as const;

export type Lang = keyof typeof ui;
export type TranslationKey = keyof (typeof ui)['en'];

export const defaultLang: Lang = 'en';

// Languages written right-to-left. We add 'ar' content in a later step.
const rtlLanguages: string[] = ['ar'];

export function getDir(lang: string): 'ltr' | 'rtl' {
  return rtlLanguages.includes(lang) ? 'rtl' : 'ltr';
}

// Returns a function t('nav.map') that looks the text up for one language.
export function getTranslator(lang: Lang = defaultLang) {
  return function t(key: TranslationKey): string {
    return ui[lang][key];
  };
}