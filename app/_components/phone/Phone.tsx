'use client';

import type {FC} from 'react';
import {Space} from 'antd';
import {PhoneOutlined} from '@ant-design/icons';

import {formatPhoneForHref} from '@/app/_utils/helpers';
import {MAIN_PHONE} from '@/app/_utils/typography';

interface IPhone {
  className?: string;
  withIcon?: boolean;
}

/**
 * Phone component.
 */
const Phone: FC<IPhone> = ({className, withIcon = true}) => (
  <Space>
    {withIcon && <PhoneOutlined />}

    <a href={`tel:${formatPhoneForHref(MAIN_PHONE)}`}>
      <span className={className}>{MAIN_PHONE}</span>
    </a>
  </Space>
);

export default Phone;
