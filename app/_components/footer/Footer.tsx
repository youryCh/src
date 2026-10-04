import {Typography} from 'antd';
import type {FC} from 'react';
import Image from 'next/image';

import {MAIN_TITLE} from '@/app/_utils/typography';
import SocialButtons from '@/app/_components/socialButtons/SocialButtons';
import Address from '@/app/_components/address/Address';
import NavigationMenu from '@/app/_components/navigationMenu/NavigationMenu';

import styles from './footer.module.scss';

/**
 * Footer component.
 */
const Footer: FC = () => (
  <div className={styles.mainContainer}>
    <div className={styles.menuContainer}>
      <NavigationMenu className={styles.navMenu} />
    </div>

    <div className={styles.container}>
      <Image
        className={styles.invertIcon}
        width="182"
        height="100"
        src="/logo.svg"
        alt="logo"
      />

      <Address />
      <SocialButtons />

      <Typography>
        {`© ${new Date().getFullYear()} ${MAIN_TITLE}`}
      </Typography>
    </div>
  </div>
);

export default Footer;
