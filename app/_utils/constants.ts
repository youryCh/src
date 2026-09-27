import type {TMenuItem} from '@/app/_types/common';

export const DEFAULT_PATH = '/';
export const POLICY_LAST_UPDATED = '27 сентября 2026 г.';

export const SERVICES = [
  {id: 1, title: 'Ремонт генераторов', desc: 'Description 1', img: '/repair.svg'},
  {id: 2, title: 'Установка и подключение', desc: 'Description 2', img: '/setup.svg'},
  {id: 3, title: 'Ремонт АВР и ИБП', desc: 'Description 3', img: '/electronicsRepair.svg'},
  {id: 4, title: 'Обслуживание генераторов', desc: 'Description 4', img: '/service.svg'},
  {id: 5, title: 'Заказать генератор и установку', desc: 'Description 5', img: '/electronicsRepair.svg'},
  {id: 6, title: 'Комплектующие и запчасти', desc: 'Description 6', img: '/parts.svg'}
];

export const MENU_ITEMS: TMenuItem[] = [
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

export const SERVICE_TYPE = [
  {value: 'Ремонт генераторов', label: 'Ремонт генераторов'},
  {value: 'Установка и подключение', label: 'Установка и подключение'},
  {value: 'Ремонт АВР и ИБП', label: 'Ремонт АВР и ИБП'},
  {value: 'Обслуживание генераторов', label: 'Обслуживание генераторов'},
  {value: 'Заказать генератор и установку', label: 'Заказать генератор и установку'},
  {value: 'Комплектующие и запчасти', label: 'Комплектующие и запчасти'}
];
