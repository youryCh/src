import TemporalText from '@/app/_components/temporalText/TemporalText';

import styles from './page.module.scss';

/**
 * Work presentation page.
 */
export default function Work() {
  return (
    <div className={styles.textCenter}>
      <h1>
        Работы
      </h1>

      <TemporalText />
    </div>
  );
}
