import type { Metadata, Viewport } from 'next';
import { HOME_DESCRIPTION, HOME_TITLE, SITE_URL } from '@/lib/site';
import { fontVariables } from './fonts';
import './globals.css';

/** Site-wide defaults; indexable pages override them with `pageMetadata`. */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#4a5b32',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={fontVariables} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
