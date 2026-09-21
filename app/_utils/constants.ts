import type {TMenuItem} from '@/app/_types/common';

export const DEFAULT_PATH = '/';

export const SERVICES = [
  {id: 1, title: 'Заказ генератора', desc: 'Description 1', img: '/main.svg'},
  {id: 2, title: 'Установка генератора', desc: 'Description 2', img: '/main.svg'},
  {id: 3, title: 'Подключение генератора', desc: 'Description 3', img: '/main.svg'},
  {id: 4, title: 'Пусконаладочные работы', desc: 'Description 4', img: '/main.svg'},
  {id: 5, title: 'Техническое обслуживание', desc: 'Description 5', img: '/main.svg'},
  {id: 6, title: 'Ремонт генераторов', desc: 'Description 6', img: '/main.svg'}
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
