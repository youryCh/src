'use client';

import type {FC} from 'react';
import {Button, Space} from 'antd';
import Image from 'next/image';

import {formatPhoneForHref} from '@/app/_utils/helpers';

import styles from './socialButtons.module.scss';

/**
 * Social networks buttons component.
 */
const SocialButtons: FC = () => (
  <Space>
    <Button
      className={styles.phoneButton}
      type="link" 
      shape="circle" 
      icon={
        <Image
          className={styles.phoneIcon}
          alt="phone icon"
          src="/phoneCircle.svg"
          width="30"
          height="30"
        />
      } 
      href={`tel:${formatPhoneForHref(process.env.NEXT_PUBLIC_MAIN_PHONE)}`}
    />

    <Button 
      type="link" 
      shape="circle" 
      icon={
        <Image
          className={styles.vkIcon}
          alt="vk icon"
          src="/vk.svg"
          width="30"
          height="30"
        />
      } 
      href={process.env.NEXT_PUBLIC_VK_PATH}
      target="_blank"
    />

    <Button 
      type="link" 
      shape="circle" 
      icon={
        <Image
          className={styles.maxIcon}
          alt="max icon"
          src="/max.svg"
          width="30"
          height="30"
        />
      }
      href={process.env.NEXT_PUBLIC_MAX_PATH}
      target="_blank"
    />
  </Space>
);

export default SocialButtons;
