'use client';

import {Menu, type MenuProps} from 'antd';
import type {FC} from 'react';
import {usePathname} from 'next/navigation';
import Link from 'next/link';

import {TMenuItem} from '@/app/_types/common';
import {DEFAULT_PATH} from '@/app/_utils/constants';

import styles from './navigationMenu.module.scss';

type TNavigationMenuProps = Pick<MenuProps, 'mode' | 'className' | 'onClick'>;

const MENU_ITEMS: TMenuItem[] = [
 {
    label: <Link href="/">Услуги</Link>,
    key: '/'
  },
  {
    label: <Link href="/work">Работы</Link>,
    key: '/work/'
  },
  {
    label: <Link href="/about">О нас</Link>,
    key: '/about/'
  },
  {
    label: <Link href="/contacts">Контакты</Link>,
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
      selectedKeys={[pathname || DEFAULT_PATH]}
      onClick={onClick}
    />
  );
};

export default NavigationMenu;
