'use client';

import {Alert, Button} from 'antd';
import {type FC, useEffect, useState} from 'react';

import styles from './styles.module.scss';

/**
 * Cookies agreement banner.
 */
const CookieBanner: FC = () => {
  const [isAccepted, setIsAccepted] = useState<boolean>(true);

  const handleAccept = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setIsAccepted(true);
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsAccepted(localStorage.getItem('cookiesAccepted') === 'true');
    }
  }, [setIsAccepted]);

  if (isAccepted === true) return null;

  return (
    <Alert
      className={styles.banner}
      title="Мы используем файлы cookie для улучшения работы сайта."
      type="info"
      description={
        <Button
          type="primary"
          size="small"
          onClick={handleAccept}
        >
          Понятно
        </Button>
      }
      banner
    />
  );
};

export default CookieBanner;
