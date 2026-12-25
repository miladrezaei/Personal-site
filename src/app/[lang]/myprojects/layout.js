import { pageMetadata } from '@/i18n/server';

export function generateMetadata({ params }) {
  return pageMetadata(params, 'projects');
}

export default function Layout({ children }) {
  return children;
}
