import { createInstance } from 'i18next';

export function createI18n(lang, dictionary) {
  const instance = createInstance();

  instance.init({
    lng: lang,
    resources: { [lang]: { translation: dictionary } },
    fallbackLng: false,
    initAsync: false,
    interpolation: { escapeValue: false },
  });

  return instance;
}
