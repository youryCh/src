'use client';

import {Alert, Button} from 'antd';
import {type FC, useState} from 'react';

import styles from './styles.module.scss';

/**
 * Cookies agreement banner.
 */
const CookieBanner: FC = () => {
  const [isAccepted, setIsAccepted] = useState(localStorage.getItem('cookiesAccepted') === 'true');

  const handleAccept = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setIsAccepted(true);
  };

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
