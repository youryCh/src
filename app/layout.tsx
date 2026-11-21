/* eslint-disable @next/next/no-img-element */

import './global.scss';
import type {Metadata} from 'next';
import {AntdRegistry} from '@ant-design/nextjs-registry';
import {ThemeProvider} from 'next-themes';
import Script from 'next/script';

import {MAIN_PAGE_META_DESCRIPTION, MAIN_PAGE_META_TITLE} from '@/app/_utils/typography';
import Header from '@/app/_components/header/Header';
import Footer from '@/app/_components/footer/Footer';
import MessageFloatButton from '@/app/_components/messageFloatButton/MessageFloatButton';
import CookiesAlert from '@/app/_components/alert/CookiesAlert';

import styles from './layout.module.scss';
import AntdThemeProvider from './providers';
import MetrikaTracker from './metrika-tracker';

export const metadata: Metadata = {
  title: MAIN_PAGE_META_TITLE,
  description: MAIN_PAGE_META_DESCRIPTION
};

/**
 * Main App layout.
 */
export default function RootLayout({children}: LayoutProps<'/'>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={styles.container}>
        <AntdRegistry>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
          >
            <AntdThemeProvider>
              <Header />

              <main className={styles.mainContent}>
                {children}
              </main>

              <Footer />

              <MessageFloatButton />

              <CookiesAlert />
            </AntdThemeProvider>
          </ThemeProvider>
        </AntdRegistry>

        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
            })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=113520263', 'ym');

            ym(113520263, 'init', {
                defer: true,
                webvisor: true,
                clickmap: true,
                ecommerce: "dataLayer",
                accurateTrackBounce: true,
                trackLinks: true
            });
          `}
        </Script>

        <MetrikaTracker />

        <noscript>
          <div>
            <img
              alt=""
              src="https://mc.yandex.ru/watch/113520263"
              style={{position: 'absolute', left: '-9999px'}}
            />
          </div>
        </noscript>
      </body>
    </html>
  );
}
