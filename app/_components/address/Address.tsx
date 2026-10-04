import {Space, Typography} from 'antd';
import Image from 'next/image';

import {MAIN_ADDRESS} from '@/app/_utils/typography';
import Phone from '@/app/_components/phone/Phone';

import styles from './address.module.scss';

/**
 * Address component.
 */
export default function Address() {
  return (
    <Space className={styles.container} vertical>
      <Space>
        <Image
          className={styles.invertIcon}
          alt="home image"
          src="/home.svg"
          width="18"
          height="18"
        />

        <Typography>{MAIN_ADDRESS}</Typography>
      </Space>

      <Phone className={styles.phone} />
    </Space>
  );
}
