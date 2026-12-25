'use client';
import { useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import { createI18n } from './instance';

function TranslationProvider({ lang, dictionary, children }) {
  const [i18n] = useState(() => createI18n(lang, dictionary));

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}

export default TranslationProvider;
