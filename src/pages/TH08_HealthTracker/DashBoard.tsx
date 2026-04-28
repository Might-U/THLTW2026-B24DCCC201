import React from 'react';
import { Card, Row, Col, Statistic, Timeline, Progress, Typography } from 'antd';
import { FireOutlined, ThunderboltOutlined, HeartOutlined, AimOutlined } from '@ant-design/icons';

const { Text } = Typography;

const Dashboard = () => {
  return (
    <div style={{ padding: 24 }}>
      <Row gutter={[16, 16]}>
        <Col span={6}><Card><Statistic title="Buổi tập tháng này" value={12} prefix={<ThunderboltOutlined />} suffix="/ 20" /></Card></Col>
        <Col span={6}><Card><Statistic title="Calo tiêu thụ" value={4500} prefix={<FireOutlined />} suffix="kcal" valueStyle={{ color: '#ff4d4f' }} /></Card></Col>
        <Col span={6}><Card><Statistic title="Chuỗi ngày tập" value={5} prefix={<HeartOutlined />} valueStyle={{ color: '#cf1322' }} /></Card></Col>
        <Col span={6}><Card><Statistic title="Hoàn thành mục tiêu" value={75} prefix={<AimOutlined />} suffix="%" /></Card></Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col span={16}>
          <Card title="Thống kê tuần này">
            <div style={{ marginBottom: 16 }}><Text>Thứ 2: 45p</Text><Progress percent={60} strokeColor="#1890ff" /></div>
            <div style={{ marginBottom: 16 }}><Text>Thứ 4: 60p</Text><Progress percent={85} strokeColor="#52c41a" /></div>
            <div style={{ marginBottom: 16 }}><Text>Thứ 6: 30p</Text><Progress percent={40} strokeColor="#faad14" /></div>
            <div style={{ marginBottom: 16 }}><Text>Chủ nhật: 90p</Text><Progress percent={100} strokeColor="#f5222d" /></div>
          </Card>
        </Col>
        <Col span={8}>
          <Card title="5 Buổi tập gần nhất">
            {/* Timeline v4 dùng cấu trúc thẻ con Timeline.Item */}
            <Timeline>
              <Timeline.Item color="green">Cardio - 30p (Hôm nay)</Timeline.Item>
              <Timeline.Item color="blue">Strength - 45p (Hôm qua)</Timeline.Item>
              <Timeline.Item color="orange">Yoga - 60p (26/04)</Timeline.Item>
              <Timeline.Item color="red">HIIT - 20p (24/04)</Timeline.Item>
              <Timeline.Item color="blue">Strength - 50p (22/04)</Timeline.Item>
            </Timeline>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;