'use client';

import {Button, Result} from 'antd';

import type {IErrorProps} from '@/app/_types/common';

/**
 * Error page.
 */
export default function Error({reset}: IErrorProps) {
  return (
    <Result
      status="500"
      title="500"
      subTitle="Что-то пошло не так. На сервере произошла ошибка."
      extra={
        <Button type="primary" onClick={() => reset()}>
          Перезагрузить
        </Button>
      }
    />
  );
}
