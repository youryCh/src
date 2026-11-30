import {Fragment} from 'react';
import type {Metadata} from 'next';
import {Card, Col, Divider, Row, Space} from 'antd';
import {Meta} from 'antd/es/list/Item';
import Image from 'next/image';
import Title from 'antd/es/typography/Title';
import Text from 'antd/es/typography/Text';
import Paragraph from 'antd/es/typography/Paragraph';

import Phone from '@/app/_components/phone/Phone';
import UspButtons from '@/app/_components/uspButtons/UspButtons';
import WorkDescription from '@/app/_components/workDescription/WorkDescription';
import {MAIN_PAGE_META_DESCRIPTION, MAIN_PAGE_META_TITLE, MAIN_TITLE} from '@/app/_utils/typography';
import {SERVICES} from '@/app/_utils/constants';

import styles from './layout.module.scss';

export const metadata: Metadata = {
  title: MAIN_PAGE_META_TITLE,
  description: MAIN_PAGE_META_DESCRIPTION
};

/**
 * Home page.
 */
export default function Home() {
  return (
    <Fragment>
      <div className={styles.uspContainer}>
        <Title className={styles.mainTitle}>{MAIN_TITLE}</Title>
        <Title className={styles.subTitle} level={2}>Ремонт и установка генераторов</Title>

        <div className={styles.homeImageContainer}>
          <Image
            className={styles.homeImage}
            src="/homePageImg.svg"
            alt=""
            width={800} 
            height={300}
            priority 
          />
        </div>

        <div>
          <Paragraph className={styles.mainText}>
            Обслуживание, ремонт, монтаж и подключение систем резервного и бесперебойного электроснабжения. Генераторы дизельные, бензиновые, инверторные для дома. Настройка автоматики • АВР • ИБП
          </Paragraph>

          <Space className={styles.phoneContainer}>
            <Text className={styles.phoneText}>Телефон: </Text>
            <Phone withIcon={false} />
          </Space>
        </div>

        <div className={styles.buttons}>
          <UspButtons className={styles.phone} />
        </div>
      </div>

      {/** Услуги */}

      <Divider className={styles.services}>Наши услуги</Divider>

      <Row gutter={[32, 32]}>
        {SERVICES.map(({desc, id, img, title}) => (
          <Col 
            key={id}
            xs={24}
            sm={12}
            md={12}
            lg={8}
          >
            <Card
              className={styles.card}
              cover={
                <Image 
                  className={styles.invertCard}
                  alt={title}
                  src={img}
                  width="0"
                  height="300"
                  draggable={false}
                />
              }
              hoverable
            >
              <Meta
                className={styles.meta}
                title={title}
                description={desc}
              />
            </Card>
          </Col>
        ))}
      </Row>

      <WorkDescription />
    </Fragment>
  );
}
