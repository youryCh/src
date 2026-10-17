import type {MasonryItemType} from 'antd/es/masonry/MasonryItem';

export const DEFAULT_PATH = '/';
export const MAX_LINK = 'https://max.ru/u/f9LHodD0cOLp8RYJrqpJFhrXxWcxWBQbrDB9hKRPaUR0E4GyjGWnj6sox48';
export const VK_LINK = 'https://vk.ru/specremcenter';

export const SERVICES = [
  {
    id: 1,
    title: 'Обслуживание генераторов',
    desc: 'Регулярное ТО, замена расходных материалов и жидкостей. Предотвратим внезапные поломки и продлим срок службы вашего генератора.',
    img: '/service.svg'
  },
  {
    id: 2,
    title: 'Ремонт генераторов', 
    desc: 'Профессиональное устранение любых неисправностей. Оперативный выезд мастера и оригинальные запчасти для восстановления стабильной работы.',
    img: '/repair.svg'
  },
    {
    id: 3,
    title: 'Консультация, продажа, сопровождение и доставка',
    desc: 'Помощь в подборе оптимальной мощности и комплексная реализация проекта. Получите готовое решение для энергонезависимости.',
    img: '/order.svg'
  },
  {
    id: 4,
    title: 'Установка и подключение',
    desc: 'Монтаж и пусконаладка систем резервного энергоснабжения под ключ. Гарантируем безопасность и строгое соблюдение технических стандартов.',
    img: '/setup.svg'
  },
  {
    id: 5,
    title: 'Ремонт АВР и ИБП',
    desc: 'Диагностика и ремонт систем автоматического ввода резерва и источников бесперебойного питания.',
    img: '/electronicsRepair2.svg'
  },
  {
    id: 6,
    title: 'Комплектующие и запчасти',
    desc: 'Широкий ассортимент оригинальных деталей и качественных аналогов в наличии. Подберем всё необходимое под вашу модель.',
    img: '/parts.svg'
  }
];

export const SERVICE_TYPE = [
  {value: 'Обслуживание генераторов', label: 'Обслуживание генераторов'},
  {value: 'Ремонт генераторов', label: 'Ремонт генераторов'},
  {value: 'Консультация, продажа, сопровождение и доставка', label: 'Консультация, продажа, сопровождение и доставка'},
  {value: 'Установка и подключение', label: 'Установка и подключение'},
  {value: 'Ремонт АВР и ИБП', label: 'Ремонт АВР и ИБП'},
  {value: 'Комплектующие и запчасти', label: 'Комплектующие и запчасти'}
];

export const WORK_PHOTOS: MasonryItemType[] = [
  {
    key: 'photo_1',
    height: 680,
    data: {src: '/works/photo_1.jpg'}
  },
  {
    key: 'photo_2',
    height: 710,
    data: {src: '/works/photo_2.jpg'}
  },
  {
    key: 'photo_7',
    height: 260,
    data: {src: '/works/photo_7.jpg'}
  },
  {
    key: 'photo_8',
    height: 400,
    data: {src: '/works/photo_8.jpg'}
  },
  {
    key: 'photo_14',
    height: 500,
    data: {src: '/works/photo_14.jpg'}
  },
  {
    key: 'photo_10',
    height: 230,
    data: {src: '/works/photo_10.jpg'}
  },
  {
    key: 'photo_3',
    height: 600,
    data: {src: '/works/photo_3.jpg'}
  },
  {
    key: 'photo_4',
    height: 400,
    data: {src: '/works/photo_4.jpg'}
  },
  {
    key: 'photo_9',
    height: 230,
    data: {src: '/works/photo_9.jpg'}
  },
  {
    key: 'photo_6',
    height: 260,
    data: {src: '/works/photo_6.jpg'}
  },
  {
    key: 'photo_11',
    height: 720,
    data: {src: '/works/photo_11.jpg'}
  },
  {
    key: 'photo_12',
    height: 600,
    data: {src: '/works/photo_12.jpg'}
  },
  {
    key: 'photo_13',
    height: 750,
    data: {src: '/works/photo_13.jpg'}
  },
  {
    key: 'photo_5',
    height: 540,
    data: {src: '/works/photo_5.jpg'}
  },
  {
    key: 'photo_15',
    height: 600,
    data: {src: '/works/photo_15.jpg'}
  }
];
