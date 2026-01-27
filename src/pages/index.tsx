import { Tabs, Card, Statistic, Row, Col } from 'antd';
import ProductList from './ProductList';
import OrderList from './OrderList';
import { useModel } from 'umi';

export default () => {
  const { products, orders } = useModel('useProductOrderModel');

  // Tính toán thống kê cho Dashboard
  const revenue = orders
    .filter((o: any) => o.status === 'Hoàn thành')
    .reduce((sum: number, o: any) => sum + o.totalAmount, 0);

  return (
    <div style={{ padding: 20 }}>
      <Row gutter={16} style={{ marginBottom: 20 }}>
        <Col span={6}><Card><Statistic title="Tổng sản phẩm" value={products.length} /></Card></Col>
        <Col span={6}><Card><Statistic title="Doanh thu" value={revenue} suffix="đ" /></Card></Col>
        <Col span={6}><Card><Statistic title="Đơn hàng" value={orders.length} /></Card></Col>
      </Row>

      <Tabs defaultActiveKey="1" items={[
        { key: '1', label: 'Quản lý Sản phẩm', children: <ProductList /> },
        { key: '2', label: 'Quản lý Đơn hàng', children: <OrderList /> },
      ]} />
    </div>
  );
};