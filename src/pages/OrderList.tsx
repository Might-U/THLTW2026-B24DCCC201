import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, InputNumber, Space, Tag, message, Typography } from 'antd';
import { PlusOutlined, EyeOutlined } from '@ant-design/icons';
import { useModel } from 'umi';

const { Text } = Typography;

const OrderList: React.FC = () => {
  const { products, orders, setOrders, handleStockChange } = useModel('useProductOrderModel');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [viewOrder, setViewOrder] = useState<any>(null);
  const [form] = Form.useForm();

  // Watch giá trị để tính tổng tiền realtime
  const selectedProducts = Form.useWatch('selectedProducts', form) || [];

  const totalAmount = selectedProducts.reduce((sum: number, item: any) => {
    const product = products.find((p: any) => p.id === item.productId);
    return sum + (product ? product.price * (item.quantity || 0) : 0);
  }, 0);

  // Xử lý tạo đơn hàng
  const handleCreateOrder = (values: any) => {
    const newOrder = {
      id: `DH${Date.now().toString().slice(-5)}`,
      ...values,
      totalAmount,
      status: 'Chờ xử lý',
      createdAt: new Date().toLocaleDateString('vi-VN'),
    };

    setOrders([newOrder, ...orders]);
    setIsModalVisible(false);
    form.resetFields();
    message.success('Tạo đơn hàng thành công!');
  };

  // Xử lý đổi trạng thái và cập nhật kho
  const updateOrderStatus = (orderId: string, newStatus: string) => {
    const order = orders.find((o: any) => o.id === orderId);
    if (newStatus === 'Hoàn thành') {
      handleStockChange(order.selectedProducts, 'decrease');
    } else if (newStatus === 'Đã hủy' && order.status === 'Hoàn thành') {
      handleStockChange(order.selectedProducts, 'increase');
    }

    setOrders(orders.map((o: any) => o.id === orderId ? { ...o, status: newStatus } : o));
    message.info(`Đã chuyển trạng thái sang: ${newStatus}`);
  };

  const columns = [
    { title: 'Mã đơn', dataIndex: 'id', key: 'id' },
    { title: 'Khách hàng', dataIndex: 'customerName', key: 'customerName' },
    { title: 'Tổng tiền', dataIndex: 'totalAmount', render: (v: number) => v.toLocaleString('vi-VN') + ' đ' },
    { 
      title: 'Trạng thái', 
      dataIndex: 'status',
      render: (status: string, record: any) => (
        <Select 
          value={status} 
          onChange={(val) => updateOrderStatus(record.id, val)}
          style={{ width: 120 }}
        >
          <Select.Option value="Chờ xử lý">Chờ xử lý</Select.Option>
          <Select.Option value="Đang giao">Đang giao</Select.Option>
          <Select.Option value="Hoàn thành">Hoàn thành</Select.Option>
          <Select.Option value="Đã hủy">Đã hủy</Select.Option>
        </Select>
      )
    },
    { title: 'Ngày tạo', dataIndex: 'createdAt' },
    { 
      title: 'Thao tác', 
      render: (_: any, record: any) => (
        <Button icon={<EyeOutlined />} onClick={() => setViewOrder(record)}>Xem</Button>
      ) 
    },
  ];

  return (
    <div>
      <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalVisible(true)} style={{ marginBottom: 16 }}>
        Tạo đơn hàng mới
      </Button>

      <Table dataSource={orders} columns={columns} rowKey="id" />

      {/* Modal Tạo đơn hàng */}
      <Modal title="Tạo đơn hàng mới" open={isModalVisible} onOk={() => form.submit()} onCancel={() => setIsModalVisible(false)} width={700}>
        <Form form={form} layout="vertical" onFinish={handleCreateOrder}>
          <Form.Item name="customerName" label="Tên khách hàng" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Số điện thoại" rules={[{ required: true, pattern: /^[0-9]{10,11}$/, message: 'SĐT 10-11 số' }]}>
            <Input />
          </Form.Item>
          
          <Form.List name="selectedProducts">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                    <Form.Item {...restField} name={[name, 'productId']} rules={[{ required: true, message: 'Chọn SP' }]}>
                      <Select placeholder="Chọn sản phẩm" style={{ width: 250 }}>
                        {products.map((p: any) => (
                          <Select.Option key={p.id} value={p.id} disabled={p.quantity === 0}>
                            {p.name} (Kho: {p.quantity})
                          </Select.Option>
                        ))}
                      </Select>
                    </Form.Item>
                    <Form.Item {...restField} name={[name, 'quantity']} rules={[{ required: true, message: 'Nhập SL' }]}>
                      <InputNumber min={1} placeholder="SL" />
                    </Form.Item>
                    <Button onClick={() => remove(name)} danger>Xóa</Button>
                  </Space>
                ))}
                <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>Thêm sản phẩm vào đơn</Button>
              </>
            )}
          </Form.List>
          
          <div style={{ marginTop: 16, textAlign: 'right' }}>
            <Text strong style={{ fontSize: 18 }}>Tổng cộng: {totalAmount.toLocaleString('vi-VN')} đ</Text>
          </div>
        </Form>
      </Modal>

      {/* Modal Xem chi tiết */}
      <Modal title="Chi tiết đơn hàng" open={!!viewOrder} onCancel={() => setViewOrder(null)} footer={null}>
        {viewOrder && (
          <div>
            <p><b>Khách hàng:</b> {viewOrder.customerName}</p>
            <p><b>SĐT:</b> {viewOrder.phone}</p>
            <Table 
              pagination={false}
              dataSource={viewOrder.selectedProducts} 
              columns={[
                { title: 'Sản phẩm', dataIndex: 'productId', render: (id) => products.find((p: any) => p.id === id)?.name },
                { title: 'SL', dataIndex: 'quantity' }
              ]} 
            />
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrderList;