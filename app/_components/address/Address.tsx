import {Space, Typography} from 'antd';
import {HomeOutlined} from '@ant-design/icons';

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
        <HomeOutlined />
        <Typography>{MAIN_ADDRESS}</Typography>
      </Space>

      <Phone className={styles.phone} />
    </Space>
  );
}
