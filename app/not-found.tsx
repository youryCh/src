'use client';

import Link from 'next/link';
import {Button, Result} from 'antd';

import {DEFAULT_PATH} from '@/app/_utils/constants';

/**
 * Main Not Found page.
 */
export default function NotFound() {
  return (
    <Result
      status="404"
      title="404"
      subTitle="Запрашиваемая вами страница не существует"
      extra={
        <Link
          href={DEFAULT_PATH}
          scroll={false}
          prefetch={false}
          passHref
        >
          <Button type="primary">На главную</Button>
        </Link>
      }
    />
  );
}
