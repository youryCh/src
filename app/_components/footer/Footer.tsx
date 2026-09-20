import {Divider, Typography} from 'antd';

import {MAIN_TITLE} from '@/app/_utils/typography';

import styles from './footer.module.scss';

/**
 * Footer component.
 */
export default function Footer() {
  return (
    <div className={styles.container}>
      <Divider className={styles.divider} />

      <Typography>
        {`© ${new Date().getFullYear()} ${MAIN_TITLE}`}
      </Typography>
    </div>
  );
}
