import TemporalText from '@/app/_components/temporalText/TemporalText';

import styles from './page.module.scss';

/**
 * About page.
 */
export default function About() {
  return (
    <div className={styles.textCenter}>
      <h1>
        О нас
      </h1>

      <TemporalText />
    </div>
  );
}
