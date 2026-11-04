'use client';

import {type FC, Fragment, useState} from 'react';
import {Button, Space} from 'antd';
import dynamic from 'next/dynamic';

import Phone from '@/app/_components/phone/Phone';

/**
 * @prop {string} [className] Phone button className.
 */
interface IUspButtons {
  className?: string;
}

const SignUpModal = dynamic(() => import('@/app/_components/modals/SignUpModal'), {ssr: false});

/**
 * Uniq Selling Point buttons component.
 */
const UspButtons: FC<IUspButtons> = ({className}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onSignUpClick = () => {
    setIsModalOpen(true);
  };

  const onModalCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <Fragment>
      <Space>
        <Button
          type="primary"
          size="large"
          onClick={onSignUpClick}
        >
          Записаться
        </Button>

        <Button type="primary" size="large">
          <Phone className={className} withIcon={false} />
        </Button>
      </Space>

      {isModalOpen && <SignUpModal isOpen={isModalOpen} onCancel={onModalCancel} />}
    </Fragment>
  );
};

export default UspButtons;
