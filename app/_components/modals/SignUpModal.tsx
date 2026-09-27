'use client';

import {Fragment, useState, type FC} from 'react';
import {Modal, Form, Select, Input, notification} from 'antd';

import {SERVICE_TYPE} from '@/app/_utils/constants';

/**
 * @prop {boolean} open open modal flag.
 * @prop {() => void} onCancel cancel modal handler.
 */
interface ISignupModal {
  open: boolean;
  onCancel: () => void;
}

/**
 * Sign up modal window.
 */
const SignUpModal: FC<ISignupModal> = ({open, onCancel}) => {
  const [loading, setLoading] = useState(false);

  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();

  const modalCloseHandler = () => {
    form.resetFields();
    onCancel();
  };

  const onModalOk = async () => {
    try {
      const values = await form.validateFields();

      setLoading(true);

      const response = await fetch('/send.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          serviceType: values.serviceType,
          address: values.address,
          name: values.name,
          phone: values.phone
        })
      });

      if (!response.ok) throw new Error('Ошибка сервера при отправке формы');

      api.success({title: 'Заявка успешно отправлена!', placement: 'bottomRight'});
      modalCloseHandler();
    } catch (error) {
      if (error instanceof Error) {
        api.error({title: 'Не удалось отправить заявку. Попробуйте позже', placement: 'bottomRight'});
        console.error('Submit error: ', error);
      }
    } finally {
      setLoading(false);
    }
  };


  const normalizePhone = (value: string) => {
    if (!value) return value;

    const number = value.replace(/[^\d]/g, '');

    // format by mask +7 (XXX) XXX-XX-XX
    if (number.length <= 1) return '+7';
    if (number.length <= 4) return `+7 (${number.slice(1)}`;
    if (number.length <= 7) return `+7 (${number.slice(1, 4)}) ${number.slice(4)}`;
    if (number.length <= 9) return `+7 (${number.slice(1, 4)}) ${number.slice(4, 7)}-${number.slice(7)}`;

    return `+7 (${number.slice(1, 4)}) ${number.slice(4, 7)}-${number.slice(7, 9)}-${number.slice(9, 11)}`;
  };

  return (
    <Fragment>
      {contextHolder}
      <Modal
        title="Записаться"
        cancelText="Отменить"
        okText="Отправить"
        open={open}
        loading={loading}
        onOk={onModalOk}
        onCancel={modalCloseHandler}
      >
        <Form layout="vertical" form={form}>
          <Form.Item name="serviceType" label="Услуга">
            <Select
              placeholder="Выберите услугу"
              options={SERVICE_TYPE}
              allowClear
            />
          </Form.Item>

          <Form.Item name="address" label="Ваш адрес">
            <Input placeholder="Введите адрес" allowClear />
          </Form.Item>

          <Form.Item name="name" label="Ваше имя">
            <Input placeholder="Введите имя" allowClear />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Ваш телефон"
            initialValue="+7"
            normalize={normalizePhone}
            rules={[
              {required: true, message: 'Пожалуйста, введите телефон'},
              { 
                pattern: /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/, 
                message: 'Введите корректный номер телефона' 
              }
            ]}
          >
            <Input
              type="tel"
              maxLength={18}
              allowClear
            />
          </Form.Item>
        </Form>
      </Modal>
    </Fragment>
  );
};

export default SignUpModal;
