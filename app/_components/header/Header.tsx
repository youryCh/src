'use client';

import {Divider, Button, Space, Drawer} from 'antd';
import {type FC, Fragment, useState} from 'react';
import {useRouter} from 'next/navigation';
import Image from 'next/image';

import {DEFAULT_PATH} from '@/app/_utils/constants';
import {MAIN_TITLE} from '@/app/_utils/typography';
import SocialButtons from '@/app/_components/socialButtons/SocialButtons';
import Address from '@/app/_components/address/Address';
import SignUpModal from '@/app/_components/modals/SignUpModal';
import NavigationMenu from '@/app/_components/navigationMenu/NavigationMenu';

import styles from './header.module.scss';

/**
 * Main header component.
 */
const Header: FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const router = useRouter();

  return (
    <Fragment>
      <div className={styles.container}>
        <div className={styles.menuContainer}>
          <Image
            className={styles.cursorPointer}
            width="182"
            height="80"
            src="/logo.svg"
            alt="logo"
            onClick={() => router.push(DEFAULT_PATH)}
          />

          <NavigationMenu />
        </div>

        <Space className={styles.rightActions}>
          <div className={styles.desktopInfo}>
            <Address />
            <SocialButtons />
          </div>

          <Button
            className={styles.signUpButton}
            type="primary"
            onClick={() => setIsModalOpen(true)}
          >
            Записаться
          </Button>

          <Button
            className={styles.burgerButton}
            type="text"
            icon={
              <Image
                alt="menu"
                src="/menu.svg"
                width="40"
                height="40"
              />
            }
            onClick={() => setIsMobileMenuOpen(true)}
          />
        </Space>
      </div>

      {/** Mobile menu */}

      <Drawer
        className={styles.drawer}
        placement="top"
        size={450}
        title={MAIN_TITLE}
        closable={{placement: 'end'}}
        open={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      >
        <NavigationMenu
          className={styles.mobileMenu}
          mode="vertical"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        <div className={styles.mobileInfo}>
          <Divider />

          <Address />

          <div style={{marginTop: 16}}>
            <SocialButtons />
          </div>

          <Button
            className={styles.signUpButtonMobile}
            type="primary"
            size="large"
            onClick={() => setIsModalOpen(true)}
          >
            Записаться
          </Button>
        </div>
      </Drawer>

      <Divider className={styles.divider} />

      <SignUpModal isOpen={isModalOpen} onCancel={() => setIsModalOpen(false)} />
    </Fragment>
  );
}

export default Header;
