import React, { useState, useEffect } from 'react';
import { Card, Table, Tag, Button, Modal, Form, Input, Select, InputNumber, message, Popconfirm, DatePicker } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';

const WorkoutLog = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const saved = localStorage.getItem('th08_workouts');
    if (saved) setLogs(JSON.parse(saved));
  }, []);

  const onFinish = (values: any) => {
    const newLog = { 
      ...values, 
      key: Date.now(), 
      date: values.date.format('YYYY-MM-DD') 
    };
    const newData = [newLog, ...logs];
    setLogs(newData);
    localStorage.setItem('th08_workouts', JSON.stringify(newData));
    setIsModalOpen(false);
    form.resetFields();
    message.success('Đã thêm buổi tập!');
  };

  return (
    <Card title="Nhật ký tập luyện" extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>Thêm buổi tập</Button>}>
      <Table 
        dataSource={logs} 
        columns={[
          { title: 'Ngày', dataIndex: 'date' },
          { title: 'Loại bài tập', dataIndex: 'type', render: (t) => <Tag color="cyan">{t}</Tag> },
          { title: 'Thời lượng (phút)', dataIndex: 'duration' },
          { title: 'Calo đốt (kcal)', dataIndex: 'calories' },
          { title: 'Trạng thái', dataIndex: 'status', render: (s) => <Tag color={s === 'Hoàn thành' ? 'green' : 'orange'}>{s}</Tag> },
          {
            title: 'Thao tác',
            render: (_, record) => (
              <Popconfirm title="Xóa buổi tập này?" onConfirm={() => {
                const newData = logs.filter(item => item.key !== record.key);
                setLogs(newData);
                localStorage.setItem('th08_workouts', JSON.stringify(newData));
              }}>
                <Button type="text" danger icon={<DeleteOutlined />} />
              </Popconfirm>
            )
          }
        ]} 
      />
      <Modal title="Thêm buổi tập" visible={isModalOpen} onOk={() => form.submit()} onCancel={() => setIsModalOpen(false)}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item name="date" label="Ngày tập" rules={[{ required: true }]}><DatePicker style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="type" label="Loại bài tập" rules={[{ required: true }]}>
            <Select options={[{value: 'Cardio'}, {value: 'Strength'}, {value: 'Yoga'}, {value: 'HIIT'}]} />
          </Form.Item>
          <Form.Item name="duration" label="Thời lượng (phút)"><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="calories" label="Calo ước tính"><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="status" label="Trạng thái" initialValue="Hoàn thành">
            <Select options={[{value: 'Hoàn thành'}, {value: 'Bỏ lỡ'}]} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default WorkoutLog;