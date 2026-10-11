'use client';

import type {FC} from 'react';
import {FloatButton} from 'antd';
import Image from 'next/image';

import {formatPhoneForHref} from '@/app/_utils/helpers';
import {MAIN_PHONE} from '@/app/_utils/typography';
import {MAX_LINK, VK_LINK} from '@/app/_utils/constants';

/**
 * Global message float button.
 */
const MessageFloatButton: FC = () => (
  <FloatButton.Group
    trigger="click"
    type="primary"
    style={{insetInlineStart: 24, bottom: 24, width: 40}}
    icon={
      <Image
        alt="Написать нам"
        src="/message.svg"
        width={24}
        height={24}
      />
    }
  >
    <FloatButton
      tooltip="Написать в ВК"
      href={VK_LINK}
      target="_blank"
      icon={
        <Image
          alt="vk icon"
          src="/vk.svg"
          fill
        />
      }
    />

    <FloatButton
      tooltip="Написать в Макс"
      href={MAX_LINK}
      target="_blank"
      icon={
        <Image
          alt="max icon"
          src="/max.svg"
          fill
        />
      }
    />

    <FloatButton
      tooltip="Позвонить"
      href={`tel:${formatPhoneForHref(MAIN_PHONE)}`}
      icon={
        <Image
          alt="Позвонить нам"
          src="/phoneCircle.svg"
          fill
        />
      }
    />
  </FloatButton.Group>
);

export default MessageFloatButton;
