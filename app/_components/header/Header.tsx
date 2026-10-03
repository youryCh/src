'use client';

import {Menu, type MenuProps, Divider, Button, Space, Drawer} from 'antd';
import {useRouter} from 'next/navigation';
import {type FC, Fragment, useState} from 'react';
import Image from 'next/image';
import type {TMenuItem} from '@/app/_types/common';
import Link from 'next/link';

import SocialButtons from '@/app/_components/socialButtons/SocialButtons';
import Address from '@/app/_components/address/Address';
import SignUpModal from '@/app/_components/modals/SignUpModal';
import {DEFAULT_PATH} from '@/app/_utils/constants';
import {MAIN_TITLE} from '@/app/_utils/typography';

import styles from './header.module.scss';

export const MENU_ITEMS: TMenuItem[] = [
 {
    label: <Link href="/">Услуги</Link>,
    key: '/'
  },
  {
    label: <Link href="/work">Работы</Link>,
    key: '/work'
  },
  {
    label: <Link href="/about">О нас</Link>,
    key: '/about'
  },
  {
    label: <Link href="/contacts">Контакты</Link>,
    key: '/contacts'
  }
];

/**
 * Main header component.
 */
const Header: FC = () => {
  const [selectedKey, setSelectedKey] = useState(DEFAULT_PATH);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const router = useRouter();

  const onMenuClick: MenuProps['onClick'] = (e) => {
    setSelectedKey(e.key);
    router.push(e.key);
    setIsMobileMenuOpen(false);
  };

  const onLogoClick = () => {
    setSelectedKey(DEFAULT_PATH);
    router.push(DEFAULT_PATH);
    setIsMobileMenuOpen(false);
  };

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
            onClick={onLogoClick}
          />

          <Menu
            className={styles.desktopMenu}
            mode="horizontal"
            theme="light"
            items={MENU_ITEMS}
            selectedKeys={[selectedKey]}
            onClick={onMenuClick}
          />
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
        <Menu
          mode="vertical"
          theme="light"
          style={{borderInlineEnd: 'none', fontSize: 16}}
          items={MENU_ITEMS}
          selectedKeys={[selectedKey]}
          onClick={onMenuClick}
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
