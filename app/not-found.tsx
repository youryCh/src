'use client';

import Link from 'next/link';
import {Button, Result} from 'antd';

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
          href={process.env.NEXT_PUBLIC_DEFAULT_PATH as string}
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
