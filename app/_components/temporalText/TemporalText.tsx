import type {FC} from 'react';
import {Card} from 'antd';
import Text from 'antd/es/typography/Text';
import Title from 'antd/es/typography/Title';

import styles from './temporalText.module.scss';

const TemporalText: FC = () => (
  <Card className={styles.card}>
    <Title level={5}>Этот раздел ещё в разработке, но мы уже на связи</Title>
    <Text>Если вам нужна информация прямо сейчас — просто позвоните нам. Мы с радостью поможем!</Text>
  </Card>
);

export default TemporalText;
