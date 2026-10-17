'use client';

import type {IErrorProps} from '@/app/_types/common';

/**
 * Main layout error component.
 */
export default function GlobalError({reset}: IErrorProps) {
  return (
    <html>
      <body>
        <h2>Что-то пошло не так</h2>
        <button onClick={() => reset()}>Перезагрузить</button>
      </body>
    </html>
  )
}
