import TemporalText from '@/app/_components/temporalText/TemporalText';

import styles from './page.module.scss';

/**
 * Contacts page.
 */
export default function Contacts() {
  return (
    <div className={styles.textCenter}>
      <h1>
        Контакты
      </h1>

      <TemporalText />
    </div>
  );
}
