'use client';

import {Divider, Button, Space, Drawer} from 'antd';
import {type FC, Fragment, useState} from 'react';
import {useRouter} from 'next/navigation';
import Image from 'next/image';
import dynamic from 'next/dynamic';

import SocialButtons from '@/app/_components/socialButtons/SocialButtons';
import Address from '@/app/_components/address/Address';
import NavigationMenu from '@/app/_components/navigationMenu/NavigationMenu';
import ThemeButton from '@/app/_components/themeButton/ThemeButton';

import styles from './header.module.scss';

const SignUpModal = dynamic(() => import('@/app/_components/modals/SignUpModal'), {ssr: false});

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
            alt="логотип"
            src="/logo.svg"
            width="182"
            height="80"
            onClick={() => router.push(process.env.NEXT_PUBLIC_DEFAULT_PATH as string)}
          />

          <NavigationMenu />
        </div>

        <Space className={styles.rightActions}>
          <div className={styles.desktopInfo}>
            <Address />
            <ThemeButton />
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
                className={styles.invertIcon}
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
        size={510}
        styles={{header: {padding: '0 24px'}}}
        title={
          <div className={styles.mobileMenuLogo}>
            <Image
              className={styles.cursorPointer}
              alt="логотип"
              src="/logo.svg"
              width="182"
              height="80"
            />
          </div>
        }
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
          <ThemeButton />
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

      {isModalOpen && <SignUpModal isOpen={isModalOpen} onCancel={() => setIsModalOpen(false)} />}
    </Fragment>
  );
}

export default Header;
