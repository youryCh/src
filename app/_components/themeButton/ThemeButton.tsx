'use client';

import type {FC} from 'react';
import {Flex, Switch} from 'antd';
import Image from 'next/image';
import {useTheme} from 'next-themes';

/**
 * Theme switch button.
 */
const ThemeButton: FC = () => {
  const {setTheme, theme} = useTheme();

  return (
    <Switch
      size="medium"
      defaultChecked={false}
      checkedChildren={
        <Flex justify="flex-start" align="center">
          <Image
            alt="тёмная тема"
            src="/moon.svg"
            width={14}
            height={14}
          />
        </Flex>
      }
      unCheckedChildren={
        <Flex justify="flex-start" align="center">
          <Image
            alt="светлая тема"
            src="/sun.svg"
            width={14}
            height={14}
          />
        </Flex>
      }
      onChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    />
  );
};

export default ThemeButton;
