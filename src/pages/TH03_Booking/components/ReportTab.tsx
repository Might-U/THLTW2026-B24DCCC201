import { Card, Table, Statistic, Row, Col } from 'antd';

const ReportTab = ({ data }: any) => {
  const completed = data.bookings.filter((b: any) => b.status === 'Hoàn thành');
  
  const totalRevenue = completed.reduce((sum: number, b: any) => {
    const price = data.services.find((s: any) => s.id === b.serviceId)?.price || 0;
    return sum + price;
  }, 0);

  const revenueByEmp = data.employees.map((emp: any) => ({
    name: emp.name,
    total: completed.filter((b: any) => b.employeeId === emp.id).reduce((sum: number, b: any) => {
      const price = data.services.find((s: any) => s.id === b.serviceId)?.price || 0;
      return sum + price;
    }, 0)
  }));

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 20 }}>
        <Col span={12}><Card><Statistic title="Tổng doanh thu" value={totalRevenue} suffix="đ" /></Card></Col>
        <Col span={12}><Card><Statistic title="Lịch hẹn hoàn thành" value={completed.length} /></Card></Col>
      </Row>
      <Table title={() => <b>Doanh thu theo nhân viên</b>} dataSource={revenueByEmp} columns={[{ title: 'Nhân viên', dataIndex: 'name' }, { title: 'Doanh thu', dataIndex: 'total', render: (v) => `${v.toLocaleString()}đ` }]} pagination={false} />
    </div>
  );
};

export default ReportTab;