import "./global.scss";
import type { Metadata } from "next";
import { AntdRegistry } from '@ant-design/nextjs-registry';
import Header from './_components/header/Header';
import Footer from './_components/footer/Footer';
import styles from './layout.module.scss';

export const metadata: Metadata = {
  title: "SRC-project",
  description: "SRC company web site",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
    >
      <body className={styles.container}>
        <AntdRegistry>
          <Header />

          <main className={styles.mainContent}>
            {children}
          </main>

          <Footer />
        </AntdRegistry>
      </body>
    </html>
  );
}
