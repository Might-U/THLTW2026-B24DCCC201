import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Modal, Form, Input, Select, Tag, Space, Popconfirm, message, Tabs, Row, Col } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const AdminBlog = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [tags] = useState<string[]>(['React', 'NodeJS', 'Design', 'Life', 'Gundam']);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<any>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    const saved = localStorage.getItem('th07_posts');
    if (saved) setPosts(JSON.parse(saved));
  }, []);

  const savePosts = (data: any[]) => {
    setPosts(data);
    localStorage.setItem('th07_posts', JSON.stringify(data));
  };

  const onFinish = (values: any) => {
    let newData;
    if (editingPost) {
      newData = posts.map(p => p.id === editingPost.id ? { ...values, id: p.id, viewCount: p.viewCount, createdAt: p.createdAt } : p);
      message.success('Cập nhật thành công!');
    } else {
      newData = [...posts, { ...values, id: Date.now(), viewCount: 0, createdAt: new Date().toLocaleDateString('vi-VN') }];
      message.success('Đã thêm bài viết mới!');
    }
    savePosts(newData);
    setIsModalOpen(false);
    setEditingPost(null); 
    form.resetFields();
  };

  return (
    <Card title="Quản trị Blog">
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Bài viết" key="1">
          <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingPost(null); setIsModalOpen(true); }} style={{ marginBottom: 16 }}>
            Viết bài mới
          </Button>
          <Table 
            dataSource={posts} 
            rowKey="id"
            columns={[
              { title: 'Tiêu đề', dataIndex: 'title' },
              { title: 'Trạng thái', dataIndex: 'status', render: (s) => <Tag color="blue">{s}</Tag> },
              { title: 'Lượt xem', dataIndex: 'viewCount' },
              {
                title: 'Thao tác',
                render: (_, record) => (
                  <Space>
                    <Button icon={<EditOutlined />} onClick={() => { setEditingPost(record); form.setFieldsValue(record); setIsModalOpen(true); }} />
                    <Popconfirm title="Xóa bài?" onConfirm={() => savePosts(posts.filter(p => p.id !== record.id))}>
                      <Button danger icon={<DeleteOutlined />} />
                    </Popconfirm>
                  </Space>
                )
              }
            ]}
          />
        </Tabs.TabPane>
      </Tabs>

      <Modal 
        title={editingPost ? "Sửa bài viết" : "Thêm bài viết"} 
        visible={isModalOpen} 
        onOk={() => form.submit()} 
        onCancel={() => { setIsModalOpen(false); setEditingPost(null); }}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            <Col span={24}><Form.Item name="title" label="Tiêu đề" rules={[{ required: true }]}><Input /></Form.Item></Col>
            <Col span={12}><Form.Item name="status" label="Trạng thái" initialValue="Đã đăng"><Select options={[{value:'Đã đăng'}, {value:'Nháp'}]} /></Form.Item></Col>
            <Col span={12}><Form.Item name="imageUrl" label="Link ảnh"><Input /></Form.Item></Col>
          </Row>
          <Form.Item name="tags" label="Tags"><Select mode="multiple" options={tags.map(t => ({value: t}))} /></Form.Item>
          <Form.Item name="content" label="Nội dung (HTML)"><Input.TextArea rows={6} /></Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default AdminBlog;