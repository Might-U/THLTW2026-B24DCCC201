import { Table, Tag, Select, Rate, Input, Button } from 'antd';

const AdminTab = ({ data, onUpdate }: any) => {
  const updateStatus = (id: number, newStatus: string) => {
    const updated = data.bookings.map((b: any) => b.id === id ? { ...b, status: newStatus } : b);
    onUpdate({ ...data, bookings: updated });
  };

  const submitReview = (id: number, rating: number, comment: string) => {
    const updated = data.bookings.map((b: any) => b.id === id ? { ...b, rating, comment } : b);
    onUpdate({ ...data, bookings: updated });
  };

  const columns = [
    { title: 'Ngày/Giờ', render: (r: any) => `${r.date} ${r.time}` },
    { title: 'Dịch vụ', render: (r: any) => data.services.find((s: any) => s.id === r.serviceId)?.name },
    { title: 'Trạng thái', dataIndex: 'status', render: (s: string, r: any) => (
      <Select defaultValue={s} onChange={(val) => updateStatus(r.id, val)} style={{ width: 120 }}>
        <Select.Option value="Chờ duyệt">Chờ duyệt</Select.Option>
        <Select.Option value="Hoàn thành">Hoàn thành</Select.Option>
        <Select.Option value="Hủy">Hủy</Select.Option>
      </Select>
    )},
    { title: 'Đánh giá', render: (r: any) => r.status === 'Hoàn thành' && (
      <div>
        <Rate size="small" defaultValue={r.rating} onChange={(val) => submitReview(r.id, val, r.comment || '')} />
        <Input.Search placeholder="Phản hồi..." defaultValue={r.comment} onSearch={(val) => submitReview(r.id, r.rating || 0, val)} enterButton="Lưu" size="small" />
      </div>
    )}
  ];

  return <Table dataSource={data.bookings} columns={columns} rowKey="id" />;
};

export default AdminTab;