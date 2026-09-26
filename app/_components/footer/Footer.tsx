import {Typography} from 'antd';
import Image from 'next/image';

import {MAIN_TITLE} from '@/app/_utils/typography';
import SocialButtons from '@/app/_components/socialButtons/SocialButtons';
import Address from '@/app/_components/address/Address';

import styles from './footer.module.scss';

/**
 * Footer component.
 */
export default function Footer() {
  return (
    <div className={styles.container}>
      <Image
        width="182"
        height="80"
        src="/logo.svg"
        alt="logo"
      />

      <Address />
      <SocialButtons />

      <div className={styles.copyright}>
        <Typography>
          {`© ${new Date().getFullYear()} ${MAIN_TITLE}`}
        </Typography>
      </div>
    </div>
  );
}
