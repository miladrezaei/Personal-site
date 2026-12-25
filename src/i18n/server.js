import { cache } from 'react';
import { notFound } from 'next/navigation';
import { createI18n } from './instance';
import fa from './locales/fa.json';
import en from './locales/en.json';

const dictionaries = { fa, en };

export const getTranslation = cache((lang) => {
  if (!Object.hasOwn(dictionaries, lang)) notFound();

  const dictionary = dictionaries[lang];
  const i18n = createI18n(lang, dictionary);
  return { dictionary, t: i18n.getFixedT(lang), dir: i18n.dir(lang) };
});

export async function pageMetadata(params, page) {
  const { lang } = await params;
  const { t } = getTranslation(lang);

  return {
    title: t('metadata.' + page + '.title'),
    description: t('metadata.' + page + '.description'),
  };
}
