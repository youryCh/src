import type {FC} from 'react';
import {Button, Modal} from 'antd';
import Paragraph from 'antd/es/typography/Paragraph';
import Title from 'antd/es/typography/Title';
import Text from 'antd/es/typography/Text';
import Typography from 'antd/es/typography/Typography';

import {POLICY_LAST_UPDATED} from '@/app/_utils/typography';

import type {IModalProps} from './types';

/**
 * Privacy agreement modal.
 */
const PrivacyModal: FC<IModalProps> = ({isOpen, onCancel}) => (
  <Modal
    styles={{body: {maxHeight: '60vh', overflowY: 'auto', paddingRight: '8px'}}}
    title="Политика конфиденциальности"
    width={700}
    open={isOpen}
    footer={[
      <Button key="close" type="primary" onClick={onCancel}>
        Понятно
      </Button>
    ]}
    onOk={onCancel}
    onCancel={onCancel}
  >
    <Typography style={{fontSize: '13px', lineHeight: '1.6'}}>
      <Text type="secondary" style={{marginBottom: 12}}>
        {`Дата вступления в силу: ${POLICY_LAST_UPDATED}`}
      </Text>

      <Title level={5}>1. Общие положения</Title>

      <Paragraph>
        1.1. Настоящая Политика конфиденциальности разработана в соответствии с Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных» и определяет порядок обработки персональных данных и меры по обеспечению их безопасности, принимаемые Администрацией сайта (далее — Оператор).
      </Paragraph>

      <Paragraph>
        1.2. Настоящая Политика применяется ко всей информации, которую Оператор может получить о посетителях данного веб-сайта.
      </Paragraph>

      <Title level={5}>2. Перечень обрабатываемых данных</Title>

      <Paragraph>
        Оператор может обрабатывать следующие персональные данные Пользователя, полученные через форму контактов: имя, адрес электронной почты (email), номер контактного телефона, а также обезличенные данные (cookies, IP-адрес).
      </Paragraph>

      <Title level={5}>3. Цели обработки</Title>

      <Paragraph>
        Цель обработки персональных данных Пользователя — предоставление обратной связи, обработка входящих заявок, консультирование и отправка ответов на вопросы Пользователя.
      </Paragraph>

      <Title level={5}>4. Условия обработки и хранения</Title>

      <Paragraph>
        4.1. Базы данных, в которых хранятся и обрабатываются персональные данные граждан Российской Федерации, находятся на территории Российской Федерации.
      </Paragraph>

      <Paragraph>
        4.2. Хранение данных осуществляется не дольше, чем этого требуют цели обработки. Пользователь может в любой момент отозвать свое согласие, направив Оператору уведомление по электронной почте.
      </Paragraph>
    </Typography>
  </Modal>
);

export default PrivacyModal;
