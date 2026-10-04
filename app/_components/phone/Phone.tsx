import type {FC} from 'react';
import {Space} from 'antd';
import Image from 'next/image';

import {formatPhoneForHref} from '@/app/_utils/helpers';
import {MAIN_PHONE} from '@/app/_utils/typography';

import styles from './phone.module.scss';

/**
 * @prop {string} [className] style.
 * @prop {boolean} [withIcon] phone icon flag.
 */
interface IPhone {
  className?: string;
  withIcon?: boolean;
}

/**
 * Phone component.
 */
const Phone: FC<IPhone> = ({className, withIcon = true}) => (
  <Space>
    {withIcon && (
      <Image
        className={styles.invertIcon}
        alt="кнопка позвонить"
        src="/phone.svg"
        width="18"
        height="18"
      />
    )}

    <a href={`tel:${formatPhoneForHref(MAIN_PHONE)}`}>
      <span className={className}>{MAIN_PHONE}</span>
    </a>
  </Space>
);

export default Phone;
