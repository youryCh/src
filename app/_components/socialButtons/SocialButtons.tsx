import type {FC} from 'react';
import {Button, Space} from 'antd';
import Image from 'next/image';

import {formatPhoneForHref} from '@/app/_utils/helpers';
import {MAIN_PHONE} from '@/app/_utils/typography';

import styles from './socialButtons.module.scss';

/**
 * Social networks buttons component.
 */
const SocialButtons: FC = () => (
  <Space>
    <Button
      className={styles.phoneIcon}
      type="link" 
      shape="circle" 
      icon={
        <Image
          alt="phone icon"
          src="/phoneCircle.svg"
          width="30"
          height="30"
        />
      } 
      href={`tel:${formatPhoneForHref(MAIN_PHONE)}`}
    />

    <Button 
      type="link" 
      shape="circle" 
      icon={
        <Image
          alt="vk icon"
          src="/vk.svg"
          width="30"
          height="30"
        />
      } 
      href="https://vk.ru"
      target="_blank"
    />

    <Button 
      type="link" 
      shape="circle" 
      icon={
        <Image
          alt="max icon"
          src="/max.svg"
          width="30"
          height="30"
        />
      }
      href="https://web.max.ru"
      target="_blank"
    />
  </Space>
);

export default SocialButtons;
