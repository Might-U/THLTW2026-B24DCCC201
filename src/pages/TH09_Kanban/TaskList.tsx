import React, { useState, useEffect } from 'react';
import { Table, Button, Tag, Space, Modal, Form, Input, Select, DatePicker, Popconfirm, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import moment from 'moment';

const TaskList = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    const saved = localStorage.getItem('th09_tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  const saveTasks = (data: any[]) => {
    setTasks(data);
    localStorage.setItem('th09_tasks', JSON.stringify(data));
  };

  const handleFinish = (values: any) => {
    const formattedValues = { ...values, deadline: values.deadline.format('YYYY-MM-DD') };
    if (editingTask) {
      saveTasks(tasks.map(t => t.id === editingTask.id ? { ...formattedValues, id: t.id } : t));
    } else {
      saveTasks([...tasks, { ...formattedValues, id: Date.now() }]);
    }
    setIsModalOpen(false);
    form.resetFields();
  };

  return (
    <div style={{ padding: 24 }}>
      <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingTask(null); setIsModalOpen(true); }} style={{ marginBottom: 16 }}>
        Thêm Task mới
      </Button>
      
      <Table 
        dataSource={tasks} 
        rowKey="id"
        columns={[
          { title: 'Tên Task', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name) },
          { title: 'Trạng thái', dataIndex: 'status', filters: [{ text: 'Cần làm', value: 'Cần làm' }, { text: 'Đang làm', value: 'Đang làm' }, { text: 'Hoàn thành', value: 'Hoàn thành' }], onFilter: (value, record) => record.status === value, render: (s) => <Tag color="blue">{s}</Tag> },
          { title: 'Ưu tiên', dataIndex: 'priority', render: (p) => <Tag color={p === 'Cao' ? 'red' : 'orange'}>{p}</Tag> },
          { title: 'Deadline', dataIndex: 'deadline', sorter: (a, b) => moment(a.deadline).unix() - moment(b.deadline).unix() },
          {
            title: 'Thao tác',
            render: (_, record) => (
              <Space>
                <Button size="small" icon={<EditOutlined />} onClick={() => { setEditingTask(record); form.setFieldsValue({ ...record, deadline: moment(record.deadline) }); setIsModalOpen(true); }} />
                <Popconfirm title="Xóa task này?" onConfirm={() => saveTasks(tasks.filter(t => t.id !== record.id))}><Button size="small" danger icon={<DeleteOutlined />} /></Popconfirm>
              </Space>
            )
          }
        ]}
      />

      <Modal title={editingTask ? "Sửa Task" : "Thêm Task"} visible={isModalOpen} onOk={() => form.submit()} onCancel={() => setIsModalOpen(false)} destroyOnClose>
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="name" label="Tên task" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="status" label="Trạng thái" initialValue="Cần làm"><Select options={[{value:'Cần làm'}, {value:'Đang làm'}, {value:'Hoàn thành'}]} /></Form.Item>
          <Form.Item name="priority" label="Mức độ ưu tiên" initialValue="Trung bình"><Select options={[{value:'Cao'}, {value:'Trung bình'}, {value:'Thấp'}]} /></Form.Item>
          <Form.Item name="deadline" label="Deadline" rules={[{ required: true }]}><DatePicker style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="description" label="Mô tả"><Input.TextArea /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TaskList;