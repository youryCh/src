import {type FC, Fragment} from 'react';
import {Collapse, type CollapseProps, Divider, Space} from 'antd';

import InfoBlockItem from '@/app/_components/infoIBlockItem/InfoBlockItem';

import {ADDITIONAL_TYPES, GENERATOR_TYPES, INSTALLING_TYPES, SERVICE_ITEMS, TO_ITEMS} from './constants';

const workItems: CollapseProps['items'] = [
  {
    key: '1',
    label: 'Продажа',
    children: <p>Подбираем и сопровождаем приобретение генераторной установки с возможностью монтажа под ключ.</p>
  },
  {
    key: '2',
    label: 'Монтаж (подключение)',
    children: <p>В монтаж может входить не только его установка на площадку но и ее подготовка, заливка бетона, прокладка кабелей, монтаж заземляющего контура, подключение к дому.</p>
  },
  {
    key: '3',
    label: 'ПНР (Пусконаладочные Работы)',
    children: <p>В ПНР входит подготовка генераторной установки к первому запуску, проверка работоспособности узлов и агрегатов, тестирование при нагрузке и проверка АВР при ее наличии.</p>
  },
  {
    key: '4',
    label: 'ТО (Техническое Обслуживание)',
    children: (
      <Fragment>
        <p>В ТО может входить (согласовывается индивидуально):</p>

        <InfoBlockItem items={TO_ITEMS} />
      </Fragment>
    )
  },
  {
    key: '5',
    label: 'Ремонт, как у клиента на месте так и у себя в мастерской',
    children: (
      <Fragment>
        <p>В ремонт может входить:</p>

        <InfoBlockItem items={SERVICE_ITEMS} />
      </Fragment>
    ),
  }
];

const generatorTypes: CollapseProps['items'] = [
  {
    key: '1',
    label: 'Типы генераторных установок',
    children: <InfoBlockItem items={GENERATOR_TYPES} />
  }
];

const sellingItems: CollapseProps['items'] = [
   {
    key: '1',
    label: 'Продажа генераторов по мощности ( от 1 кВт до 800 кВт)',
    children: <p>Возможны разные производители (ТСС, Азимут, Фрегат, Фубаг, АЙ-Пауэр и тому подобное).
В основном генераторные установки подбираются исходя из среднего потребления электричества (нагрузки в кВт), так же очень важно понимать что будет запитываться. Все это не уложить в таблицу (хотя можно постараться). Практически всегда нужна консультация, мы ее всегда готовы предоставить.
Клиенты чаще всего уже знают свое потребление и запрашивают в поисковике именно порядок мощности генераторной установки (от 3 до 5 кВт) и ее тип (БГУ, ГГУ или ДГУ)
Для уточнения, в основном работать будем по агентскому договору от производителя.
Так же есть возможность как дилеры.
Либо прямое сопровождение покупки у производителя или дилера.</p>
  }
];

const installingItems: CollapseProps['items'] = [
   {
    key: '1',
    label: 'На большинство генераторов возможно установить',
    children: <InfoBlockItem items={INSTALLING_TYPES} />
  }
];

const additionalItems: CollapseProps['items'] = [
   {
    key: '1',
    label: 'На что обратить внимание при подборе генераторной установки (при необходимости поможем разобраться во всех нюансах при выборе генераторной установки или сделаем это за вас под ключ)',
    children: <InfoBlockItem items={ADDITIONAL_TYPES} />
  }
];

/**
 * Work description text component.
 */
const WorkDescription: FC = () => (
  <Space style={{width: '100%'}} vertical>
    <Divider style={{fontSize: '20px'}}>Список проводимых работ</Divider>

    <Collapse items={workItems} />

    <Divider style={{fontSize: '20px'}}>Дополнительная информация</Divider>

    <Collapse items={generatorTypes} />
    <Collapse items={sellingItems} />
    <Collapse items={installingItems} />
    <Collapse items={additionalItems} />
  </Space>
);

export default WorkDescription;
