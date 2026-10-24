'use client';

import type {FC} from 'react';
import {Card, Masonry, Watermark} from 'antd';
import Image from 'next/image';

import {WORK_PHOTOS} from '@/app/_utils/constants';

import styles from './workMasonry.module.scss';

/**
 * Work presentation component.
 */
const WorkMasonry: FC = () => (
  <Masonry
    items={WORK_PHOTOS}
    columns={{xs: 1, sm: 2, lg: 3}}
    gutter={{xs: 8, sm: 12, md: 16}}
    itemRender={({data, height, index}) => (
      <Watermark image="/logo_watermark.svg">
        <Card
          className={styles.photo}
          size="small"
          style={{height}}
          cover={
            <Image
              alt="Наши работы"
              sizes="(max-width: 576px) 100vw, (max-width: 992px) 50vw, 33vw"
              style={{objectFit: 'cover'}}
              src={data.src}
              priority={index <= 3}
              fill
            />
          }
          />
        </Watermark>
    )}
  />
);

export default WorkMasonry;
