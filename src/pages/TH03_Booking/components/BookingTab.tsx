import { Form, DatePicker, TimePicker, Select, Button, message } from 'antd';

const BookingTab = ({ data, onUpdate }: any) => {
  const [form] = Form.useForm();

  const handleBooking = (values: any) => {
    const dateStr = values.date.format('YYYY-MM-DD');
    const timeStr = values.time.format('HH:mm');

    // Logic kiểm tra trùng lịch
    const isDuplicate = data.bookings.some((b: any) => 
      b.employeeId === values.employeeId && b.date === dateStr && b.time === timeStr && b.status !== 'Hủy'
    );

    if (isDuplicate) {
      message.error('Nhân viên đã bận vào khung giờ này!');
      return;
    }

    const newBooking = { ...values, id: Date.now(), date: dateStr, time: timeStr, status: 'Chờ duyệt' };
    onUpdate({ ...data, bookings: [...data.bookings, newBooking] });
    message.success('Đặt lịch thành công!');
    form.resetFields();
  };

  return (
    <Form form={form} onFinish={handleBooking} layout="vertical">
      <Form.Item name="employeeId" label="Chọn nhân viên" required><Select options={data.employees.map((e: any) => ({ label: e.name, value: e.id }))} /></Form.Item>
      <Form.Item name="serviceId" label="Dịch vụ" required><Select options={data.services.map((s: any) => ({ label: s.name, value: s.id }))} /></Form.Item>
      <Form.Item name="date" label="Ngày" required><DatePicker /></Form.Item>
      <Form.Item name="time" label="Giờ" required><TimePicker format="HH:mm" /></Form.Item>
      <Button type="primary" htmlType="submit">Xác nhận đặt lịch</Button>
    </Form>
  );
};

export default BookingTab;