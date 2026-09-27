'use client';

import {Menu, type MenuProps, Divider, Button, Space} from 'antd';
import {useRouter} from 'next/navigation';
import {Fragment, useState} from 'react';
import Image from 'next/image';

import SocialButtons from '@/app/_components/socialButtons/SocialButtons';
import Address from '@/app/_components/address/Address';
import SignUpModal from '@/app/_components/modals/SignUpModal';
import {DEFAULT_PATH, MENU_ITEMS} from '@/app/_utils/constants';

import styles from './header.module.scss';

/**
 * Main header component.
 */
export default function Header() {
  const [selectedKey, setSelectedKey] = useState<string>(DEFAULT_PATH);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const router = useRouter();

  const onMenuClick: MenuProps['onClick'] = (e) => {
    setSelectedKey(e.key);
    router.push(e.key)
  };

  const onLogoClick = () => {
    setSelectedKey(DEFAULT_PATH);
    router.push(DEFAULT_PATH);
  };

  const onModalCancel = () => {
    setIsModalOpen(false);
  };

  const onSignUpClick = () => {
    setIsModalOpen(true);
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
            items={MENU_ITEMS}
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
            onClick={onSignUpClick}
          >
            Записаться
          </Button>
        </Space>
      </div>

      <Divider className={styles.divider} />

      <SignUpModal isOpen={isModalOpen} onCancel={onModalCancel} />
    </Fragment>
  );
}
