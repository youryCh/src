'use client';

import {useState, useEffect} from 'react';
import {Typography} from 'antd';
import {MAIN_TITLE} from '@/app/_utils/typography';

/**
 * Copyright component.
 */
export const Copyright = () => {
  const [year, setYear] = useState<number>(() => new Date().getFullYear());

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear());
  }, []);

  return (
    <Typography>
      {`© ${year} ${MAIN_TITLE}`}
    </Typography>
  );
};
