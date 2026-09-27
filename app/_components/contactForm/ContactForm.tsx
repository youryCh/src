'use client';

import {Fragment, useState, type FC} from 'react';
import {Button, Checkbox, Form, Input, notification} from 'antd';
import TextArea from 'antd/es/input/TextArea';

import PrivacyModal from '@/app/_components/modals/PrivacyModal';
import {MESSAGE_TYPE} from '@/app/_types/enums';

import styles from './contactForm.module.scss';

/**
 * @prop {string} email User email.
 * @prop {string} name User name.
 * @prop {string} message User message.
 */
interface IForm {
  email: string;
  name: string;
  message: string;
}

/**
 * Contacts page form.
 */
const ContactForm: FC = () => {
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();

  const normalizeEmail = (value: string) => {
    if (!value) return value;

    return value
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/[^a-z0-9@._\-+]/g, '');
  };

  const onFinish = async (values: IForm) => {
    setLoading(true);

    try {
      const response = await fetch('/send.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messageType: MESSAGE_TYPE.MESSAGE,
          email: values.email,
          name: values.name,
          message: values.message
        })
      });

      if (!response.ok) throw new Error('Ошибка сервера при отправке формы');

      api.success({
        title: 'Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время',
        placement: 'bottomRight'
      });

      form.resetFields();
    } catch (error) {
      api.error({title: 'Произошла ошибка при отправке. Попробуйте позже', placement: 'bottomRight'});
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Fragment>
      {contextHolder}

      <Form
        layout="vertical"
        form={form}
        onFinish={onFinish}
      >
        <Form.Item
          name="email"
          label="Ваш адрес электронной почты"
          normalize={normalizeEmail}
          rules={[
            {required: true, message: 'Пожалуйста, введите email'},
            {type: 'email', message: 'Введите корректный email адрес'}
          ]}
        >
          <Input
            type="email"
            placeholder="example@mail.ru"
            size="large"
            allowClear
          />
        </Form.Item>

        <Form.Item name="name" label="Ваше имя">
          <Input
            placeholder="Введите имя"
            size="large"
            allowClear
          />
        </Form.Item>

        <Form.Item name="message" label="Ваше сообщение">
          <TextArea
            style={{height: 100, resize: 'none'}}
            placeholder="Ваше сообщение"
            size="large"
            maxLength={100}
            allowClear
          />
        </Form.Item>

        <Form.Item
          name="agreement"
          valuePropName="checked"
          rules={[
            {
              validator: (_, value) =>
                value ? Promise.resolve() : Promise.reject(new Error('Необходимо согласие на обработку данных'))
            }
          ]}
        >
          <Checkbox checked={isChecked} onChange={(e) => setIsChecked(e.target.checked)}>
            {`Я согласен на обработку `}

            <a 
              href="#privacy" 
              onClick={(e) => {
                e.preventDefault();
                setIsModalOpen(true);
              }}
            >
              персональных данных
            </a>
          </Checkbox>
        </Form.Item>

        <Form.Item>
          <Button
            className={styles.submitButton}
            type="primary"
            htmlType="submit"
            loading={loading}
            disabled={!isChecked}
          >
            Отправить сообщение
          </Button>
        </Form.Item>
      </Form>

      <PrivacyModal isOpen={isModalOpen} onCancel={() => setIsModalOpen(false)} />
    </Fragment>
  );
};

export default ContactForm;
