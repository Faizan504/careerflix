import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './site.css';
import { SiteHeader, SiteFooter, SharedDialogs } from '@/components/SiteChrome';
import { Sprite } from '@/components/Icon';
import { Runtime } from '@/components/PageScript';
import { JsonLd } from '@/components/seo/PageSeo';
import { orgLd, SITE_NAME, SITE_DESC } from '@/lib/seo';
import { env } from '@/lib/server/env';

/* fonts are self-hosted (app/fonts, SIL Open Font License): no request leaves the site to load them */
const body = localFont({ src: [{ path: './fonts/hanken-grotesk-latin-400-normal.woff2', weight: '400' }, { path: './fonts/hanken-grotesk-latin-500-normal.woff2', weight: '500' }, { path: './fonts/hanken-grotesk-latin-600-normal.woff2', weight: '600' }], variable: '--font-hanken', display: 'swap' });
const display = localFont({ src: './fonts/bricolage-grotesque-latin-opsz-normal.woff2', weight: '200 800', variable: '--font-bricolage', display: 'swap' });
const mono = localFont({ src: './fonts/jetbrains-mono-latin-400-normal.woff2', weight: '400', variable: '--font-jetbrains', display: 'swap', preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: { default: SITE_NAME, template: '%s | ' + SITE_NAME },
  description: SITE_DESC,
  applicationName: SITE_NAME,
  robots: env.noindex ? { index: false, follow: false, noarchive: true } : undefined,
  formatDetection: { telephone: false }
};
export const viewport: Viewport = { themeColor: '#f8f9fc', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={[body.variable, display.variable, mono.variable].join(' ')} suppressHydrationWarning>
      <head>
        {/* lets the stylesheet run reveal and loader effects only when scripts run */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Sprite />
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <SharedDialogs />
        <JsonLd data={orgLd()} />
        <Runtime />
      </body>
    </html>
  );
}
