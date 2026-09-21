import type {FC} from 'react';
import {Modal, type ModalProps} from 'antd';

import TemporalText from '@/app/_components/temporalText/TemporalText';

type TSignUpModal = Required<Pick<ModalProps, 'open' | 'onCancel'>>;

/**
 * Sign up modal window.
 */
const SignUpModal: FC<TSignUpModal> = ({open, onCancel}) => {
  const onModalOk = () => {
    // TODO: push message somewhere
    //@ts-expect-error: TODO: check type
    onCancel();
  };

  return (
    <Modal
      title="Записаться"
      cancelText="Отменить"
      okText="Отправить"
      open={open}
      onOk={onModalOk}
      onCancel={onCancel}
    >
      <TemporalText />
    </Modal>
  );
};

export default SignUpModal;
