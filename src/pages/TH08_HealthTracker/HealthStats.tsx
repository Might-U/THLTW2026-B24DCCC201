import React, { useState, useEffect } from 'react';
import { Card, Table, Tag, Button, Modal, Form, InputNumber, message, Space, Popconfirm } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';

const HealthStats = () => {
  const [data, setData] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const saved = localStorage.getItem('th08_health_stats');
    if (saved) setData(JSON.parse(saved));
  }, []);

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { label: 'Thiếu cân', color: 'blue' };
    if (bmi < 25) return { label: 'Bình thường', color: 'green' };
    if (bmi < 30) return { label: 'Thừa cân', color: 'yellow' };
    return { label: 'Béo phì', color: 'red' };
  };

  const handleAdd = (values: any) => {
    // BMI = Cân nặng (kg) / (Chiều cao (m) ^ 2)
    const heightInM = values.height / 100;
    const bmi = parseFloat((values.weight / (heightInM * heightInM)).toFixed(1));
    
    const newEntry = {
      ...values,
      key: Date.now(),
      bmi,
      date: new Date().toLocaleDateString('vi-VN'),
    };
    
    const newData = [newEntry, ...data];
    setData(newData);
    localStorage.setItem('th08_health_stats', JSON.stringify(newData));
    setIsModalOpen(false);
    form.resetFields();
    message.success('Đã lưu chỉ số sức khỏe!');
  };

  const columns = [
    { title: 'Ngày', dataIndex: 'date' },
    { title: 'Cân nặng (kg)', dataIndex: 'weight' },
    { title: 'Chiều cao (cm)', dataIndex: 'height' },
    { 
      title: 'BMI', 
      dataIndex: 'bmi', 
      render: (bmi: number) => {
        const cat = getBMICategory(bmi);
        return <Space>{bmi} <Tag color={cat.color}>{cat.label}</Tag></Space>;
      } 
    },
    { title: 'Nhịp tim (bpm)', dataIndex: 'heartRate' },
    { title: 'Giờ ngủ', dataIndex: 'sleep' },
    {
      title: 'Thao tác',
      render: (_: any, record: any) => (
        <Popconfirm title="Xóa dòng này?" onConfirm={() => {
          const newData = data.filter(item => item.key !== record.key);
          setData(newData);
          localStorage.setItem('th08_health_stats', JSON.stringify(newData));
        }}>
          <Button type="text" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      )
    }
  ];

  return (
    <Card title="Nhật ký chỉ số sức khỏe" extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)}>Cập nhật chỉ số</Button>}>
      <Table dataSource={data} columns={columns} />
      <Modal title="Nhập chỉ số sức khỏe" visible={isModalOpen} onOk={() => form.submit()} onCancel={() => setIsModalOpen(false)}>
        <Form form={form} layout="vertical" onFinish={handleAdd}>
          <Form.Item name="weight" label="Cân nặng (kg)" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="height" label="Chiều cao (cm)" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="heartRate" label="Nhịp tim nghỉ ngơi (bpm)"><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="sleep" label="Giờ ngủ hôm qua"><InputNumber style={{ width: '100%' }} /></Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default HealthStats;