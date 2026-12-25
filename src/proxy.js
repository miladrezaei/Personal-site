import { NextResponse } from 'next/server';
import { defaultLanguage, languages } from './i18n/config';

export function proxy(request) {
  const preferred = request.cookies.get('language')?.value;
  const lang = languages.includes(preferred) ? preferred : defaultLanguage;
  const url = request.nextUrl.clone();

  url.pathname = '/' + lang + (url.pathname === '/' ? '' : url.pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/', '/myprojects', '/resume'],
};
