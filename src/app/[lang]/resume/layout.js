import { pageMetadata } from '@/i18n/server';

export function generateMetadata({ params }) {
  return pageMetadata(params, 'resume');
}

export default function Layout({ children }) {
  return children;
}
