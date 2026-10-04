import './global.scss';
import type {Metadata} from 'next';
import {AntdRegistry} from '@ant-design/nextjs-registry';
import {ThemeProvider} from 'next-themes';

import {MAIN_TITLE} from '@/app/_utils/typography';
import Header from '@/app/_components/header/Header';
import Footer from '@/app/_components/footer/Footer';
import MessageFloatButton from '@/app/_components/messageFloatButton/MessageFloatButton';

import styles from './layout.module.scss';
import AntdThemeProvider from './providers';

export const metadata: Metadata = {
  title: MAIN_TITLE,
  description: "Сайт компании Специализированный Ремонтный Центр",
};

/**
 * Main App layout.
 */
export default function RootLayout({ children }: LayoutProps<'/'>) {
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
            </AntdThemeProvider>
          </ThemeProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
