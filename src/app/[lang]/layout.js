import '../globals.css';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import TranslationProvider from '@/i18n/provider';
import { languages } from '@/i18n/config';
import { getTranslation } from '@/i18n/server';

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  const { dictionary, dir } = getTranslation(lang);

  return (
    <html lang={lang} dir={dir}>
      <body className='antialiased'>
        <TranslationProvider key={lang} lang={lang} dictionary={dictionary}>
          <Header />
          {children}
          <Footer />
        </TranslationProvider>
      </body>
    </html>
  );
}
