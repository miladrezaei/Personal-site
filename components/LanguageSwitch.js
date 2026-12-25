'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { FiGlobe } from 'react-icons/fi';

function LanguageSwitch() {
  const { t, i18n } = useTranslation();
  const pathname = usePathname();
  const router = useRouter();
  const lang = i18n.language === 'fa' ? 'en' : 'fa';
  const href = pathname.replace(/^\/(fa|en)(?=\/|$)/, '/' + lang);

  const handleChange = (event) => {
    event.preventDefault();
    document.cookie = `language=${lang}; Path=/; Max-Age=31536000; SameSite=Lax`;
    router.push(href + window.location.search + window.location.hash);
  };

  return (
    <Link
      href={href}
      hrefLang={lang}
      lang={lang}
      onNavigate={handleChange}
      className='inline-flex items-center gap-2 rounded-xl border border-slate-600 px-3 py-2 text-sm text-amber-400 hover:bg-slate-800'
    >
      <FiGlobe aria-hidden='true' />
      {t('nav.switchLanguage')}
    </Link>
  );
}

export default LanguageSwitch;
