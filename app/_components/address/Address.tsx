import {Space, Typography} from 'antd';
import {PhoneOutlined, HomeOutlined} from '@ant-design/icons';

import {MAIN_ADDRESS, MAIN_PHONE} from '@/app/_utils/typography';
import {formatPhoneForHref} from '@/app/_utils/helpers';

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

      <Space>
        <PhoneOutlined />

        <a href={`tel:${formatPhoneForHref(MAIN_PHONE)}`}>
          <Typography>{MAIN_PHONE}</Typography>
        </a>
      </Space>
    </Space>
  );
}
