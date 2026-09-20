import {MAIN_TITLE} from '@/app/_utils/typography';
import MainGenerator from '@/app/_components/icons/MainGenerator';

import styles from './layout.module.scss';

/**
 * Home page.
 */
export default function Home() {
  return (
    <div className={styles.textCenter}>
      <h1>{MAIN_TITLE}</h1>

      <div className={styles.mainImage}>
        <MainGenerator />
      </div>
    </div>
  );
}
