import {Button, Space} from 'antd';

import VkIcon from '@/app/_components/icons/VkIcon';
import MaxIcon from '@/app/_components/icons/MaxIcon';

/**
 * Social networks buttons component.
 */
export default function SocialButtons() {
  return (
    <Space>
      <Button 
        type="link" 
        shape="circle" 
        icon={<VkIcon />} 
        href="https://vk.ru"
        target="_blank"
      />

      <Button 
        type="link" 
        shape="circle" 
        icon={<MaxIcon />} 
        href="https://web.max.ru"
        target="_blank"
      />
    </Space>
  );
}
