import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Modal, Form, Input, InputNumber, Select, Tag, Space, Tabs, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const { TabPane } = Tabs;

const StudyManager = () => {
  const [subjects, setSubjects] = useState<string[]>(['Toán', 'Văn', 'Anh', 'Khoa học', 'Công nghệ']); // Danh mục mặc định
  const [logs, setLogs] = useState<any[]>([]);
  const [goals, setGoals] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  // 1. Load data từ LocalStorage khi khởi động
  useEffect(() => {
    const data = localStorage.getItem('study_data');
    if (data) {
      const parsed = JSON.parse(data);
      if (parsed.subjects) setSubjects(parsed.subjects);
      if (parsed.logs) setLogs(parsed.logs);
      if (parsed.goals) setGoals(parsed.goals);
    }
  }, []);

  // 2. Hàm lưu dữ liệu vào LocalStorage
  const saveData = (newSubjects: string[], newLogs: any[], newGoals: any[]) => {
    localStorage.setItem('study_data', JSON.stringify({
      subjects: newSubjects,
      studyLogs: newLogs,
      goals: newGoals
    }));
  };

  // 3. Xử lý thêm Nhật ký học tập
  const handleAddLog = (values: any) => {
    const newLog = { ...values, id: Date.now() };
    const updatedLogs = [...logs, newLog];
    setLogs(updatedLogs);
    saveData(subjects, updatedLogs, goals);
    setIsModalOpen(false);
    form.resetFields();
    message.success('Đã thêm tiến độ học tập!');
  };

  // 4. Hàm tính toán trạng thái mục tiêu
  const checkGoalStatus = (subject: string) => {
    const totalTime = logs
      .filter(log => log.subject === subject)
      .reduce((sum, current) => sum + (current.duration || 0), 0);
    
    const goal = goals.find(g => g.subject === subject)?.targetTime || 0;
    
    if (goal === 0) return <Tag color="default">Chưa đặt mục tiêu</Tag>;
    return totalTime >= goal 
      ? <Tag color="success">Hoàn thành ({totalTime}/{goal}p)</Tag> 
      : <Tag color="warning">Chưa đạt ({totalTime}/{goal}p)</Tag>;
  };

  const columns = [
    { title: 'Môn học', dataIndex: 'subject', key: 'subject' },
    { title: 'Thời lượng (phút)', dataIndex: 'duration', key: 'duration' },
    { title: 'Nội dung', dataIndex: 'content', key: 'content' },
    { title: 'Ghi chú', dataIndex: 'note', key: 'note' },
    { 
      title: 'Hành động', 
      key: 'action',
      render: (_: any, record: any) => (
        <Button type="link" danger onClick={() => {
          const newLogs = logs.filter(l => l.id !== record.id);
          setLogs(newLogs);
          saveData(subjects, newLogs, goals);
        }}><DeleteOutlined /></Button>
      )
    },
  ];
  
  // Hàm thêm môn học mới
const handleAddSubject = (name: string) => {
  if (!name || subjects.includes(name)) {
    message.error('Môn học không hợp lệ hoặc đã tồn tại!');
    return;
  }
  const newSubjects = [...subjects, name];
  setSubjects(newSubjects);
  saveData(newSubjects, logs, goals);
};

// Hàm xóa môn học
const handleDeleteSubject = (name: string) => {
  const newSubjects = subjects.filter(s => s !== name);
  const newLogs = logs.filter(l => l.subject !== name); // Xóa luôn các log liên quan môn đó
  setSubjects(newSubjects);
  setLogs(newLogs);
  saveData(newSubjects, newLogs, goals);
  message.success(`Đã xóa môn ${name}`);
};

  return (
    <Card title="Bài 2: Quản lý tiến độ học tập">
      <Tabs defaultActiveKey="1">
        <TabPane tab="Nhật ký học tập" key="1">
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalOpen(true)} style={{ marginBottom: 16 }}>
            Thêm buổi học
          </Button>
          <Table dataSource={logs} columns={columns} rowKey="id" />
        </TabPane>

        <TabPane tab="Quản lý Danh mục & Mục tiêu" key="2">
  <div style={{ marginBottom: 16, display: 'flex', gap: 8 }}>
    <Input 
      placeholder="Nhập tên môn học mới..." 
      id="newSubjectInput"
      onPressEnter={(e: any) => {
        handleAddSubject(e.target.value);
        e.target.value = '';
      }}
    />
    <Button type="primary" onClick={() => {
      const input = document.getElementById('newSubjectInput') as HTMLInputElement;
      handleAddSubject(input.value);
      input.value = '';
    }}>Thêm môn</Button>
  </div>

  <Table 
    dataSource={subjects.map(s => ({ name: s }))} 
    rowKey="name"
    pagination={false}
    columns={[
      { title: 'Tên môn học', dataIndex: 'name', key: 'name' },
      { 
        title: 'Mục tiêu (phút)', 
        key: 'goal',
        render: (_, record) => (
          <InputNumber 
            min={0} 
            placeholder="Đặt phút..."
            value={goals.find(g => g.subject === record.name)?.targetTime}
            onChange={(val) => {
              const newGoals = [...goals.filter(g => g.subject !== record.name), { subject: record.name, targetTime: val }];
              setGoals(newGoals);
              saveData(subjects, logs, newGoals);
            }}
          />
        )
      },
      { title: 'Trạng thái', key: 'status', render: (record) => checkGoalStatus(record.name) },
      { 
        title: 'Gỡ', 
        key: 'delete',
        render: (_, record) => (
          <Button type="link" danger onClick={() => handleDeleteSubject(record.name)}>
            <DeleteOutlined />
          </Button>
        )
      }
    ]}
  />
</TabPane>
      </Tabs>

      <Modal title="Thêm tiến độ học tập" open={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()}>
        <Form form={form} onFinish={handleAddLog} layout="vertical">
          <Form.Item name="subject" label="Chọn môn học" rules={[{ required: true }]}>
            <Select options={subjects.map(s => ({ label: s, value: s }))} />
          </Form.Item>
          <Form.Item name="duration" label="Thời lượng (phút)" rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="content" label="Nội dung đã học">
            <Input.TextArea />
          </Form.Item>
          <Form.Item name="note" label="Ghi chú">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default StudyManager;