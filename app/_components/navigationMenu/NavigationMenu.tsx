'use client';

import {Menu, type MenuProps} from 'antd';
import type {FC} from 'react';
import {usePathname} from 'next/navigation';
import Link from 'next/link';

import {TMenuItem} from '@/app/_types/common';

import styles from './navigationMenu.module.scss';

type TNavigationMenuProps = Pick<MenuProps, 'mode' | 'className' | 'onClick'>;

const MENU_ITEMS: TMenuItem[] = [
 {
    label: <Link href="/" prefetch={false}>Услуги</Link>,
    key: '/'
  },
  {
    label: <Link href="/work" prefetch={false}>Работы</Link>,
    key: '/work/'
  },
  {
    label: <Link href="/about" prefetch={false}>О нас</Link>,
    key: '/about/'
  },
  {
    label: <Link href="/contacts" prefetch={false}>Контакты</Link>,
    key: '/contacts/'
  }
];

/**
 * Navigation menu component.
 */
const NavigationMenu: FC<TNavigationMenuProps> = ({
  mode = 'horizontal',
  className = styles.desktopMenu,
  onClick
}) => {
  const pathname = usePathname();

  return (
    <Menu
      theme="light"
      className={className}
      mode={mode}
      items={MENU_ITEMS}
      selectedKeys={[pathname]}
      onClick={onClick}
    />
  );
};

export default NavigationMenu;
