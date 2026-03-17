import { Form, Input, Button, Table, Space, InputNumber, Divider, message } from 'antd';

const SetupTab = ({ data, onUpdate }: any) => {
  const [empForm] = Form.useForm();
  const [svcForm] = Form.useForm();

  // Thêm nhân viên
  const addEmployee = (values: any) => {
    const newEmp = { ...values, id: `EMP-${Date.now()}` };
    onUpdate({ ...data, employees: [...data.employees, newEmp] });
    empForm.resetFields();
    message.success('Đã thêm nhân viên');
  };

  // Thêm dịch vụ
  const addService = (values: any) => {
    const newSvc = { ...values, id: `SVC-${Date.now()}` };
    onUpdate({ ...data, services: [...data.services, newSvc] });
    svcForm.resetFields();
    message.success('Đã thêm dịch vụ');
  };

  return (
    <div>
      <h3>Quản lý nhân viên</h3>
      <Form form={empForm} onFinish={addEmployee} layout="inline" style={{ marginBottom: 20 }}>
        <Form.Item name="name" label="Tên" required><Input /></Form.Item>
        <Form.Item name="limit" label="Giới hạn khách/ngày" required><InputNumber min={1} /></Form.Item>
        <Button type="primary" htmlType="submit">Thêm</Button>
      </Form>
      <Table dataSource={data.employees} columns={[{ title: 'Tên', dataIndex: 'name' }, { title: 'Giới hạn', dataIndex: 'limit' }]} pagination={false} size="small" />

      <Divider />

      <h3>Quản lý dịch vụ</h3>
      <Form form={svcForm} onFinish={addService} layout="inline" style={{ marginBottom: 20 }}>
        <Form.Item name="name" label="Tên dịch vụ" required><Input /></Form.Item>
        <Form.Item name="price" label="Giá" required><InputNumber min={0} /></Form.Item>
        <Button type="primary" htmlType="submit">Thêm</Button>
      </Form>
      <Table dataSource={data.services} columns={[{ title: 'Dịch vụ', dataIndex: 'name' }, { title: 'Giá', dataIndex: 'price', render: (v) => `${(v || 0).toLocaleString()}đ` }]} pagination={false} size="small" />
    </div>
  );
};

export default SetupTab;