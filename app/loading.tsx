'use client';

import {Spin} from 'antd';

/**
 * Loading page.
 */
export default function Loading() {
  return <Spin description="Загрузка..." fullscreen />;
}
