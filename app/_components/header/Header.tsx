'use client';

import {Menu, type MenuProps} from 'antd';
import {useRouter} from 'next/navigation';
import {useState} from 'react';

type MenuItem = Required<MenuProps>['items'][number];

const menuItems: MenuItem[] = [
 {
    label: 'Услуги',
    key: '/',
    // icon: <MailOutlined />,
  },
  {
    label: 'Работы',
    key: '/work',
    // icon: <AppstoreOutlined />,
    // disabled: true,
  },
  {
    label: 'Контакты',
    key: '/contacts'
  }
];

export default function Header() {
  const [selectedKey, setSelectedKey] = useState<string>('/');

  const router = useRouter();

  const onClick: MenuProps['onClick'] = (e) => {
    // console.log('Menu clicked ', e.key);
    setSelectedKey(e.key);
    router.push(e.key)
  };

  return (
    <Menu
      mode="horizontal"
      theme="dark"
      items={menuItems}
      selectedKeys={[selectedKey]}
      onClick={onClick}
    />
  );
}
