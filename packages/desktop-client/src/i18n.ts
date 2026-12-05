import { initReactI18next } from 'react-i18next';

import * as Platform from '@actual-app/core/shared/platform';
import i18n from 'i18next';
import resourcesToBackend from 'i18next-resources-to-backend';

import { languages } from './languages';

// Playwright runs keep the English source keys so the existing end-to-end
// suite stays deterministic. Real builds default to Bahasa Melayu.
const DEFAULT_LANGUAGE = Platform.isPlaywright ? 'en' : 'ms';

export const availableLanguages = Platform.isPlaywright
  ? []
  : Object.keys(languages)
      .map(path => path.split('/')[2].split('.')[0])
      // Only Bahasa Melayu is exposed. The English file remains the source
      // of the natural-language keys used for fallback.
      .filter(language => language === 'ms');

const isLanguageAvailable = (language: string) =>
  Object.hasOwn(languages, `/locale/${language}.json`);

const loadLanguage = (language: string) => {
  if (!isLanguageAvailable(language)) {
    throw new Error(`Unknown locale ${language}`);
  }
  return languages[`/locale/${language}.json`]();
};

void i18n
  .use(initReactI18next)
  .use(resourcesToBackend(loadLanguage))
  .init({
    lng: DEFAULT_LANGUAGE,

    // allow keys to be phrases having `:`, `.`
    nsSeparator: false,
    keySeparator: false,
    // do not load a fallback
    fallbackLng: false,
    interpolation: {
      escapeValue: false,
    },
    react: {
      transSupportBasicHtmlNodes: false,
    },
  });

const resolveLanguage = (language: string) => {
  // Bahasa Melayu is the only supported locale. Playwright keeps English.
  if (language === DEFAULT_LANGUAGE && isLanguageAvailable(DEFAULT_LANGUAGE)) {
    return DEFAULT_LANGUAGE;
  }

  const lowercaseLanguage = language.toLowerCase();
  if (
    lowercaseLanguage === DEFAULT_LANGUAGE &&
    isLanguageAvailable(DEFAULT_LANGUAGE)
  ) {
    return DEFAULT_LANGUAGE;
  }

  return undefined;
};

export const setI18NextLanguage = (language: string | null) => {
  const defaultLanguages = Array.isArray(navigator.languages)
    ? navigator.languages
    : [navigator.language || DEFAULT_LANGUAGE];
  const languagesToTry = language ? [language] : defaultLanguages;

  let resolved: string | undefined;

  for (const lang of languagesToTry) {
    resolved = resolveLanguage(lang);
    if (resolved) break;
  }

  if (!resolved) {
    // Fall back to Bahasa Melayu.
    console.info(
      language
        ? `Unknown locale ${language}, falling back to ${DEFAULT_LANGUAGE}`
        : `Unknown locales [${languagesToTry.join(', ')}] falling back to ${DEFAULT_LANGUAGE}`,
    );
    resolved = DEFAULT_LANGUAGE;
  }

  if (resolved === i18n.language) {
    return; // language is already set
  }

  void i18n.changeLanguage(resolved);
};
