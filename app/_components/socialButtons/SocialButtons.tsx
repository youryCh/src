import {Button, Space} from 'antd';
import Image from 'next/image';

/**
 * Social networks buttons component.
 */
export default function SocialButtons() {
  return (
    <Space>
      <Button 
        type="link" 
        shape="circle" 
        icon={
          <Image
            alt="vk icon"
            src="/vk.svg"
            width="30"
            height="30"
          />
        } 
        href="https://vk.ru"
        target="_blank"
      />

      <Button 
        type="link" 
        shape="circle" 
        icon={
          <Image
            alt="max icon"
            src="/max.svg"
            width="30"
            height="30"
          />
        }
        href="https://web.max.ru"
        target="_blank"
      />
    </Space>
  );
}
