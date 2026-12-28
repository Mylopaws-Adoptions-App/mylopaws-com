import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Scripts } from '@/components/Scripts';
import { VercelAnalytics } from '@/components/VercelAnalytics';
import { CartProvider } from '@/components/shop/CartProvider';
import { ConsentBanner } from '@/components/shop/ConsentBanner';
import { JsonLd } from '@/components/Blocks';
import { SITE } from '@/lib/site';
import { orgSchema, websiteSchema } from '@/lib/seo';

// Latin Montserrat is self-hosted and preloaded with a size-matched fallback, so the headline does not jump when it loads.
// Latin-ext (the rupee sign) still comes from @fontsource in globals.css.
const mont = localFont({
  src: '../../node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2', // one variable file (40 KB) instead of five weights (94 KB)
  weight: '100 900',
  variable: '--font-mont',
  display: 'swap',
  adjustFontFallback: false, // the matched fallback is in globals.css; the automatic one is measured on the thinnest weight,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Mylopaws: Pet Travel, Dermacare & Homes in Bangalore', template: '%s | Mylopaws' },
  description: SITE.description,
  applicationName: SITE.name,
  formatDetection: { telephone: false },
  other: { 'facebook-domain-verification': 'gc3faf3ob3s61b1no24iz00y4l51p0' }, // Meta Business domain verification
};

export const viewport: Viewport = { themeColor: SITE.themeColor, width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={mont.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <ConsentBanner />
        </CartProvider>
        <JsonLd data={[orgSchema, websiteSchema]} />
        <Scripts />
        <VercelAnalytics />
      </body>
    </html>
  );
}
