'use client';

import type {FC} from 'react';
import {Badge, Listy, Space, type ListyProps} from 'antd';

/**
 * @prop {number} height List height.
 * @prop {[]} items List of items.
 */
type TProps = Pick<ListyProps, 'height' | 'items'>;

/**
 * Main page Collapse item component.
 */
const InfoBlockItem: FC<TProps> = ({height = 400, items}) => (
  <Listy
    rowKey="id"
    height={height}
    items={items}
    itemRender={(item) => (
      <Space>
        <Badge status="processing" />

        {item.content}
      </Space>
    )}
  />
);

export default InfoBlockItem;
