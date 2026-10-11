'use client';

import {Button, Result} from 'antd';

/**
 * @prop {() => void} reset Reset page method.
 */
interface IErrorProps {
  reset: () => void;
}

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
