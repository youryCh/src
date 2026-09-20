'use client';

import {Menu, type MenuProps, Divider, Button, Space} from 'antd';
import {useRouter} from 'next/navigation';
import {Fragment, useState} from 'react';
import Image from 'next/image';

import SocialButtons from '@/app/_components/socialButtons/SocialButtons';
import Address from '@/app/_components/address/Address';

import styles from './header.module.scss';

type TMenuItem = Required<MenuProps>['items'][number];

const menuItems: TMenuItem[] = [
 {
    label: 'Услуги',
    key: '/'
  },
  {
    label: 'Работы',
    key: '/work'
  },
  {
    label: 'О нас',
    key: '/about'
  },
  {
    label: 'Контакты',
    key: '/contacts'
  }
];
const DEFAULT_PATH = '/';

/**
 * Main header component.
 */
export default function Header() {
  const [selectedKey, setSelectedKey] = useState<string>(DEFAULT_PATH);

  const router = useRouter();

  const onMenuClick: MenuProps['onClick'] = (e) => {
    setSelectedKey(e.key);
    router.push(e.key)
  };

  const onLogoClick = () => {
    setSelectedKey(DEFAULT_PATH);
    router.push(DEFAULT_PATH);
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
            className={styles.menu}
            mode="horizontal"
            theme="light"
            items={menuItems}
            selectedKeys={[selectedKey]}
            onClick={onMenuClick}
          />
        </div>

        <Space>
          <Address />
          <SocialButtons />

          <Button
            className={styles.signUpButton}
            type="primary"
            danger
          >
            Записаться
          </Button>
        </Space>
      </div>

      <Divider className={styles.divider} />
    </Fragment>
  );
}
