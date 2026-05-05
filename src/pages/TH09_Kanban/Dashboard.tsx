import { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Progress } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, UnorderedListOutlined } from '@ant-design/icons';

const Dashboard = () => {
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('th09_tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'Hoàn thành').length;
  const overdue = tasks.filter(t => t.status !== 'Hoàn thành' && t.deadline && new Date(t.deadline) < new Date()).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div style={{ padding: 24 }}>
      <Row gutter={16}>
        <Col span={8}>
          <Card>
            <Statistic title="Tổng số Task" value={total} prefix={<UnorderedListOutlined />} />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic title="Đã hoàn thành" value={completed} valueStyle={{ color: '#3f8600' }} prefix={<CheckCircleOutlined />} />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic title="Quá hạn" value={overdue} valueStyle={{ color: '#cf1322' }} prefix={<ClockCircleOutlined />} />
          </Card>
        </Col>
      </Row>
      <Card title="Tiến độ công việc tổng thể" style={{ marginTop: 24, textAlign: 'center' }}>
        <Progress type="circle" percent={percent} strokeColor={{ '0%': '#108ee9', '100%': '#87d068' }} />
      </Card>
    </div>
  );
};

export default Dashboard;