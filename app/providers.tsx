'use client';

import type {ReactNode} from 'react';
import {ConfigProvider, theme} from 'antd';
import {useTheme} from 'next-themes';

/**
 * Antd theme provider.
 */
export default function AntdThemeProvider({children}: {children: ReactNode}) {
  const {resolvedTheme} = useTheme();

  const currentAlgorithm = resolvedTheme === 'dark'
    ? theme.darkAlgorithm
    : theme.defaultAlgorithm;

  return (
    <ConfigProvider theme={{algorithm: currentAlgorithm}}>
      {children}
    </ConfigProvider>
  );
}
