import {Col, Row} from 'antd';
import type {Metadata} from 'next';
import styles from './page.module.scss';
import Title from 'antd/es/typography/Title';
import Paragraph from 'antd/es/typography/Paragraph';

import SocialButtons from '@/app/_components/socialButtons/SocialButtons';
import ContactForm from '@/app/_components/contactForm/ContactForm';
import {CONTACTS_PAGE_META_TITLE} from '@/app/_utils/typography';

export const metadata: Metadata = {
  title: CONTACTS_PAGE_META_TITLE
};

/**
 * Contacts page.
 */
export default function Contacts() {
  return (
    <div className={styles.textCenter}>
      <Title className={styles.mainTitle} level={2}>Контакты</Title>

      <Title className={styles.subTitle} level={3}>
        Все предложения о партнерстве или сотрудничестве вы можете присылать нам на почту по ссылке ниже или обращаться по телефону, указанному в шапке сайта.
      </Title>

      <Row gutter={[32, 32]}>
        <Col
          className={styles.addressLeftItem}
          xs={24}
          sm={12}
        >
          <Paragraph className={styles.paragraph}>{process.env.NEXT_PUBLIC_MAIN_ADDRESS}</Paragraph>
          <Paragraph className={styles.paragraph}>{`Телефон: ${process.env.NEXT_PUBLIC_MAIN_PHONE}`}</Paragraph>
          <Paragraph>Наши соцсети:</Paragraph>
          <SocialButtons />
        </Col>

        <Col
          className={styles.addressRightItem}
          xs={24}
          sm={12}
        >
          <ContactForm />
        </Col>
      </Row>
    </div>
  );
}
