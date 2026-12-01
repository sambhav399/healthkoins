import { type Metadata } from 'next';
import Script from 'next/script';
import ScrollToTop from '@healthkoins/design/components/scrolltotop';
import { ImageFavicon } from '@healthkoins/design/images';
import NextThemeProvider from '@healthkoins/design/next-theme-provider';
import '@/app/globals.css';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import LenisProvider from '@/components/providers/LenisProvider';
import ROUTES from '../constants/ROUTES';

export const metadata: Metadata = {
  title: {
    default: ROUTES.HOME.title,
    template: '%s | HealthKoins'
  },
  description: ROUTES.HOME.description,
  icons: {
    icon: ImageFavicon.src,
    apple: ImageFavicon.src
  }
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {`(() => {
            let theme = 'system';
            try {
              theme = localStorage.getItem('theme') || theme;
            } catch {}

            const resolvedTheme = theme === 'system'
              ? window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
              : theme;
            const root = document.documentElement;
            root.classList.remove('light', 'dark');
            root.classList.add(resolvedTheme);
            if (resolvedTheme === 'light' || resolvedTheme === 'dark') {
              root.style.colorScheme = resolvedTheme;
            }
          })();`}
        </Script>
      </head>
      <body suppressHydrationWarning={true}>
        <LenisProvider>
          <NextThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            disableTransitionOnChange={true}
          >
            <Header />
            <main id="main" className="main">
              {children}
            </main>
            <Footer />
            <ScrollToTop />
          </NextThemeProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
