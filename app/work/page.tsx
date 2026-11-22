import type {Metadata} from 'next';
import Title from 'antd/es/typography/Title';

import WorkMasonry from '@/app/_components/masonry/WorkMasonry';

import styles from './page.module.scss';

export const metadata: Metadata = {
  title: 'Наши работы'
};

/**
 * Work presentation page.
 */
export default function Work() {
  return (
    <div className={styles.container}>
      <Title className={styles.textCenter} level={2}>Наши работы</Title>

      <WorkMasonry />
    </div>
  );
}
