import React from 'react';
import { Card, Typography, Avatar, Space, Tag, Divider } from 'antd';
import { GithubOutlined, FacebookOutlined, MailOutlined } from '@ant-design/icons';

const About = () => (
  <div style={{ display: 'flex', justifyContent: 'center', padding: 50 }}>
    <Card style={{ width: 600, textAlign: 'center' }}>
      <Avatar size={120} src="https://fuwafuwaland.ca/cdn/shop/files/rn-image_picker_lib_temp_6bb249a9-0d4a-49e8-a226-f313ce675bff.jpg?v=1768221471" style={{ marginBottom: 20 }} />
      <Typography.Title level={2}>Minh Nguyễn</Typography.Title>
      <Typography.Paragraph type="secondary">Developer & Gundam Enthusiast</Typography.Paragraph>
      <Divider>Kỹ năng</Divider>
      <Space wrap>
        <Tag color="magenta">ReactJS</Tag><Tag color="blue">TypeScript</Tag>
        <Tag color="green">NodeJS</Tag><Tag color="orange">Ant Design</Tag>
      </Space>
      <Divider />
      <Space size="large" style={{ fontSize: 24 }}>
        <GithubOutlined /><FacebookOutlined /><MailOutlined />
      </Space>
    </Card>
  </div>
);

export default About;