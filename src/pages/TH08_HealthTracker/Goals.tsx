import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Progress, Segmented, Button, Drawer, Form, Input, Select, InputNumber, Space, Tag, Popconfirm, message, Typography } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';

const { Text } = Typography;

const Goals = () => {
  const [goals, setGoals] = useState<any[]>([]);
  const [statusFilter, setStatusFilter] = useState<string | number>('Đang thực hiện');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const saved = localStorage.getItem('th08_goals');
    if (saved) setGoals(JSON.parse(saved));
  }, []);

  const saveGoals = (newData: any[]) => {
    setGoals(newData);
    localStorage.setItem('th08_goals', JSON.stringify(newData));
  };

  const handleAdd = (values: any) => {
    const newGoal = { ...values, key: Date.now(), currentValue: 0, status: 'Đang thực hiện', percent: 0 };
    saveGoals([...goals, newGoal]);
    setIsDrawerOpen(false);
    form.resetFields();
    message.success('Đã thêm mục tiêu!');
  };

  const updateProgress = (key: number, newVal: number, target: number) => {
    const percent = Math.min(Math.round((newVal / target) * 100), 100);
    const newData = goals.map(g => 
      g.key === key ? { ...g, currentValue: newVal, percent, status: percent === 100 ? 'Đã đạt' : g.status } : g
    );
    saveGoals(newData);
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
        <Segmented 
          options={['Đang thực hiện', 'Đã đạt', 'Đã hủy']} 
          value={statusFilter} 
          onChange={(val) => setStatusFilter(val)} 
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsDrawerOpen(true)}>Thêm mục tiêu</Button>
      </div>

      <Row gutter={[16, 16]}>
        {goals.filter(g => g.status === statusFilter).map(goal => (
          <Col span={8} key={goal.key}>
            <Card 
              title={goal.title} 
              extra={<Tag color={goal.status === 'Đã đạt' ? 'green' : 'blue'}>{goal.status}</Tag>}
              actions={[
                <Popconfirm title="Xóa mục tiêu?" onConfirm={() => saveGoals(goals.filter(g => g.key !== goal.key))}>
                  <DeleteOutlined style={{ color: 'red' }} />
                </Popconfirm>
              ]}
            >
              <Space direction="vertical" style={{ width: '100%' }}>
                <Text type="secondary">Loại: {goal.type}</Text>
                <Progress percent={goal.percent} strokeColor={goal.percent === 100 ? '#52c41a' : '#1890ff'} />
                <InputNumber 
                  addonBefore="Cập nhật:" 
                  style={{ width: '100%' }} 
                  defaultValue={goal.currentValue}
                  onBlur={(e) => updateProgress(goal.key, Number(e.target.value), goal.targetValue)}
                />
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      <Drawer 
        title="Tạo mục tiêu" 
        width={360} 
        visible={isDrawerOpen} // Đã sửa open thành visible cho v4
        onClose={() => setIsDrawerOpen(false)}
      >
        <Form form={form} layout="vertical" onFinish={handleAdd}>
          <Form.Item name="title" label="Tên mục tiêu" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="type" label="Loại" initialValue="Giảm cân">
            <Select options={[{value: 'Giảm cân'}, {value: 'Tăng cơ'}, {value: 'Khác'}]} />
          </Form.Item>
          <Form.Item name="targetValue" label="Mục tiêu (con số)" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Button type="primary" block htmlType="submit">Lưu</Button>
        </Form>
      </Drawer>
    </div>
  );
};

export default Goals;