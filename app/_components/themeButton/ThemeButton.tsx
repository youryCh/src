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

  const isDarkTheme = theme === 'dark';

  return (
    <Switch
      size="medium"
      defaultChecked={isDarkTheme}
      checkedChildren={
        <Flex justify="flex-start" align="center">
          <Image
            alt="Включить тёмную тему"
            src="/moon.svg"
            width={14}
            height={14}
          />
        </Flex>
      }
      unCheckedChildren={
        <Flex justify="flex-start" align="center">
          <Image
            alt="Включить светлую тему"
            src="/sun.svg"
            width={14}
            height={14}
          />
        </Flex>
      }
      onChange={() => setTheme(isDarkTheme ? 'light' : 'dark')}
    />
  );
};

export default ThemeButton;
