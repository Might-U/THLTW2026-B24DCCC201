import React, { useState, useEffect } from 'react';
import { Card, Tabs, Row, Col, Typography, InputNumber, Alert, Space, Tag, Divider, Table, Button, Form, Modal, Input, Rate, Statistic, Select, message } from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import Chart from 'react-apexcharts';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

const TravelPlanApp = () => {
  const [destinations, setDestinations] = useState<any[]>([]);
  const [selectedPlaces, setSelectedPlaces] = useState<any[]>([]);
  const [budgetLimit, setBudgetLimit] = useState(15000000);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const saved = localStorage.getItem('th06_travel_data');
    if (saved) {
      setDestinations(JSON.parse(saved));
    } else {
      const initialData = [
        { id: 1, name: 'Vịnh Hạ Long', type: 'Biển', eating: 1500000, stay: 2000000, move: 1000000, rating: 5, img: 'https://bit.ly/3X8S5Yd', desc: 'Di sản thiên nhiên thế giới' },
        { id: 2, name: 'Sapa', type: 'Núi', eating: 1000000, stay: 1500000, move: 800000, rating: 4.5, img: 'https://bit.ly/40L5Z9P', desc: 'Thị trấn trong mây' },
      ];
      setDestinations(initialData);
      localStorage.setItem('th06_travel_data', JSON.stringify(initialData));
    }
  }, []);

  const totalEating = selectedPlaces.reduce((sum, item) => sum + (item.eating || 0), 0);
  const totalStay = selectedPlaces.reduce((sum, item) => sum + (item.stay || 0), 0);
  const totalMove = selectedPlaces.reduce((sum, item) => sum + (item.move || 0), 0);
  const totalAll = totalEating + totalStay + totalMove;

  const budgetPieOptions: any = {
    labels: ['Ăn uống', 'Lưu trú', 'Di chuyển'],
    colors: ['#ff4d4f', '#73d13d', '#1890ff'],
    title: { text: 'Phân bổ chi phí', align: 'center' },
    legend: { position: 'bottom' }
  };

  const handleSave = (values: any) => {
    const newDest = { ...values, id: Date.now(), img: values.img || 'https://bit.ly/3X8S5Yd', rating: 5 };
    const updated = [...destinations, newDest];
    setDestinations(updated);
    localStorage.setItem('th06_travel_data', JSON.stringify(updated));
    setIsModalVisible(false);
    form.resetFields();
    message.success('Đã thêm thành công!');
  };

  const handleDelete = (id: number) => {
    const updated = destinations.filter(d => d.id !== id);
    setDestinations(updated);
    localStorage.setItem('th06_travel_data', JSON.stringify(updated));
    message.warning('Đã xóa địa điểm!');
  };

  return (
    <Card style={{ margin: '10px', borderRadius: 8 }}>
      <Title level={3} style={{ textAlign: 'center' }}>Hệ Thống Lập Kế Hoạch Du Lịch (TH06)</Title>
      
      <Tabs defaultActiveKey="1" centered>
        {/* TAB NGƯỜI DÙNG */}
        <TabPane tab=" Khám phá & Lập lịch" key="1">
          <Row gutter={[24, 24]}>
            <Col xs={24} lg={16}>
              <Divider orientation="left">Điểm đến gợi ý</Divider>
              <Row gutter={[16, 16]}>
                {destinations.map(item => (
                  <Col xs={24} sm={12} md={8} key={item.id}>
                    <Card 
                      hoverable 
                      cover={<img src={item.img} alt={item.name} style={{height: 140, objectFit: 'cover'}} />}
                      actions={[<Button type="primary" ghost onClick={() => setSelectedPlaces([...selectedPlaces, item])}>Chọn</Button>]}
                    >
                      <Card.Meta title={item.name} description={<Rate disabled defaultValue={item.rating} style={{fontSize: 12}} />} />
                      <div style={{ marginTop: 8 }}><Text type="secondary">{item.desc}</Text></div>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Col>

            <Col xs={24} lg={8}>
              <Card title="Ngân sách lịch trình" bordered={false} style={{ background: '#f5f5f5' }}>
                <Space direction="vertical" style={{ width: '100%' }} size="middle">
                  <div>
                    <Text strong>Hạn mức (VND):</Text>
                    <InputNumber 
                      style={{ width: '100%' }} 
                      value={budgetLimit} 
                      onChange={(v) => setBudgetLimit(v || 0)}
                      formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                    />
                  </div>
                  <Statistic title="Tổng dự chi" value={totalAll} suffix="VND" valueStyle={{ color: totalAll > budgetLimit ? '#cf1322' : '#3f8600' }} />
                  {totalAll > budgetLimit && <Alert message="Vượt ngân sách rồi ní ơi!" type="error" showIcon />}
                  {totalAll > 0 && <Chart options={budgetPieOptions} series={[totalEating, totalStay, totalMove]} type="pie" width="100%" />}
                  <Divider />
                  <Button type="primary" block disabled={selectedPlaces.length === 0} onClick={() => message.success('Kế hoạch đã lưu!')}>Lưu kế hoạch</Button>
                </Space>
              </Card>
            </Col>
          </Row>
        </TabPane>

        {/* TAB QUẢN TRỊ */}
        <TabPane tab=" Quản trị hệ thống" key="2">
          <div style={{ padding: '10px' }}>
            <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
              <Col xs={24} sm={8}><Card><Statistic title="Tổng điểm đến" value={destinations.length} /></Card></Col>
              <Col xs={24} sm={8}><Card><Statistic title="Lịch trình đã tạo" value={128} prefix={<PlusOutlined />} /></Card></Col>
              <Col xs={24} sm={8}><Card><Statistic title="Doanh thu tháng" value={45000000} suffix="đ" /></Card></Col>
            </Row>

            <Button 
              type="primary" 
              danger
              icon={<PlusOutlined />} 
              onClick={() => setIsModalVisible(true)} // Nút bấm trực tiếp điều khiển state
              style={{ marginBottom: 16 }}
            >
              Thêm điểm đến mới
            </Button>

            <Table 
              dataSource={destinations} 
              rowKey="id"
              scroll={{ x: 800 }} 
              columns={[
                { title: 'Hình ảnh', dataIndex: 'img', render: (text) => <img src={text} width={50} style={{borderRadius: 4}} alt="tour" /> },
                { title: 'Địa điểm', dataIndex: 'name', render: (t) => <b>{t}</b> },
                { title: 'Loại hình', dataIndex: 'type', render: (t) => <Tag color="cyan">{t}</Tag> },
                { title: 'Ăn uống', dataIndex: 'eating', render: (v) => v?.toLocaleString() },
                { title: 'Lưu trú', dataIndex: 'stay', render: (v) => v?.toLocaleString() },
                { title: 'Thao tác', render: (_, record) => (
                  <Space>
                    <Button size="small" icon={<EditOutlined />} />
                    <Button size="small" danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)} />
                  </Space>
                )}
              ]}
            />
          </div>
        </TabPane>
      </Tabs>

      {/* MODAL - Đặt phẳng trong component chính */}
      <Modal 
        title="Thêm địa điểm mới" 
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
        }} 
        onOk={() => form.submit()} 
        width={700}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleSave}>
          <Row gutter={16}>
            <Col span={12}><Form.Item name="name" label="Tên điểm đến" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}><Input /></Form.Item></Col>
            <Col span={12}><Form.Item name="type" label="Loại hình" initialValue="Biển"><Select options={[{value: 'Biển'}, {value: 'Núi'}, {value: 'Thành phố'}]} /></Form.Item></Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}><Form.Item name="eating" label="Giá ăn uống" initialValue={0}><InputNumber style={{width: '100%'}} /></Form.Item></Col>
            <Col span={8}><Form.Item name="stay" label="Giá lưu trú" initialValue={0}><InputNumber style={{width: '100%'}} /></Form.Item></Col>
            <Col span={8}><Form.Item name="move" label="Giá di chuyển" initialValue={0}><InputNumber style={{width: '100%'}} /></Form.Item></Col>
          </Row>
          <Form.Item name="img" label="Link ảnh"><Input placeholder="https://..." /></Form.Item>
          <Form.Item name="desc" label="Mô tả"><Input.TextArea rows={2} /></Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default TravelPlanApp;