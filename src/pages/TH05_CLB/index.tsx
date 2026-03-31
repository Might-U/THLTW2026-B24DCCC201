import React, { useState, useEffect } from 'react';
import { Card, Tabs, Table, Button, Modal, Form, Input, Select, Tag, Space, message, Row, Col, Statistic, Radio, Divider } from 'antd';
import Chart from 'react-apexcharts';

const { TabPane } = Tabs;

const QuanLyCLB = () => {
  const [data, setData] = useState<any>({ clubs: [], applications: [] });
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isRejectModalVisible, setIsRejectModalVisible] = useState(false);
  const [isMoveModalVisible, setIsMoveModalVisible] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [targetClubId, setTargetClubId] = useState('');
  const [form] = Form.useForm();

  useEffect(() => {
    const saved = localStorage.getItem('th05_clb_data');
    if (saved) setData(JSON.parse(saved));
  }, []);

  const saveToLocal = (newData: any) => {
    setData(newData);
    localStorage.setItem('th05_clb_data', JSON.stringify(newData));
  };

  const handleAction = (status: 'Approved' | 'Rejected') => {
    if (status === 'Rejected' && !rejectReason) {
      message.error('Vui lòng nhập lý do từ chối!');
      return;
    }

    const timeLog = new Date().toLocaleString();
    const updatedApps = data.applications.map((app: any) => {
      if (selectedRowKeys.includes(app.id)) {
        const logEntry = `[${timeLog}] Admin ${status === 'Approved' ? 'Duyệt' : 'Từ chối'}${status === 'Rejected' ? ': ' + rejectReason : ''}`;
        return { ...app, status, history: [...(app.history || []), logEntry] };
      }
      return app;
    });

    saveToLocal({ ...data, applications: updatedApps });
    setSelectedRowKeys([]);
    setRejectReason('');
    setIsRejectModalVisible(false);
    message.success('Cập nhật trạng thái thành công!');
  };

  const handleMoveClub = () => {
    const updatedApps = data.applications.map((app: any) => {
      if (selectedRowKeys.includes(app.id)) {
        return { ...app, clubId: targetClubId, history: [...(app.history || []), `[${new Date().toLocaleString()}] Chuyển sang CLB mới`] };
      }
      return app;
    });
    saveToLocal({ ...data, applications: updatedApps });
    setIsMoveModalVisible(false);
    setSelectedRowKeys([]);
    message.success('Đã chuyển CLB thành công!');
  };

  const chartOptions: any = {
    chart: { type: 'bar' },
    xaxis: { categories: data.clubs.map((c: any) => c.name) },
    colors: ['#faad14', '#52c41a', '#f5222d'],
    title: { text: 'Báo cáo số lượng đơn theo trạng thái', align: 'center' }
  };

  const chartSeries = [
    { name: 'Chờ duyệt', data: data.clubs.map((c: any) => data.applications.filter((a: any) => a.clubId === c.id && a.status === 'Pending').length) },
    { name: 'Đã duyệt', data: data.clubs.map((c: any) => data.applications.filter((a: any) => a.clubId === c.id && a.status === 'Approved').length) },
    { name: 'Từ chối', data: data.clubs.map((c: any) => data.applications.filter((a: any) => a.clubId === c.id && a.status === 'Rejected').length) },
  ];

  return (
    <Card title="Hệ thống Quản lý Câu lạc bộ & Thành viên (TH05)" style={{ margin: 20 }}>
      <Tabs defaultActiveKey="1">
        
        {/* TAB 1: DANH SÁCH CLB */}
        <TabPane tab="Danh sách CLB" key="1">
          <Button type="primary" onClick={() => setIsModalVisible(true)} style={{ marginBottom: 16 }}>Thêm CLB mới</Button>
          <Table 
            dataSource={data.clubs} 
            columns={[
              { title: 'Tên CLB', dataIndex: 'name', sorter: (a,b) => a.name.localeCompare(b.name) },
              { title: 'Chủ nhiệm', dataIndex: 'leader' },
              { title: 'Trạng thái', render: () => <Tag color="blue">Đang hoạt động</Tag> },
            ]} 
          />
        </TabPane>

        {/* TAB 2: QUẢN LÝ ĐƠN ĐĂNG KÝ */}
        <TabPane tab="Duyệt Đơn Đăng Ký" key="2">
          <Space style={{ marginBottom: 16 }}>
            <Button type="primary" disabled={!selectedRowKeys.length} onClick={() => handleAction('Approved')}>Duyệt hàng loạt</Button>
            <Button danger disabled={!selectedRowKeys.length} onClick={() => setIsRejectModalVisible(true)}>Từ chối hàng loạt</Button>
          </Space>
          <Table 
            rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
            dataSource={data.applications}
            columns={[
              { title: 'Ứng viên', dataIndex: 'name' },
              { title: 'CLB', render: (r) => data.clubs.find((c:any) => c.id === r.clubId)?.name },
              { title: 'Trạng thái', dataIndex: 'status', render: (s) => (
                <Tag color={s === 'Approved' ? 'green' : s === 'Rejected' ? 'red' : 'gold'}>{s}</Tag>
              )},
              { title: 'Lịch sử', render: (r) => <Button size="small" onClick={() => Modal.info({ title: 'Chi tiết lịch sử', content: <ul>{r.history?.map((h:any, i:number) => <li key={i}>{h}</li>)}</ul> })}>Xem Log</Button> }
            ]}
          />
        </TabPane>

        {/* TAB 3: THÀNH VIÊN (CHUYỂN CLB) */}
        <TabPane tab="Quản lý Thành viên" key="3">
          <Button type="primary" disabled={!selectedRowKeys.length} onClick={() => setIsMoveModalVisible(true)} style={{ marginBottom: 16 }}>Chuyển CLB đã chọn</Button>
          <Table 
            rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
            dataSource={data.applications.filter((a: any) => a.status === 'Approved')}
            columns={[
              { title: 'Họ tên', dataIndex: 'name' },
              { title: 'Email', dataIndex: 'email' },
              { title: 'CLB Hiện tại', render: (r) => data.clubs.find((c: any) => c.id === r.clubId)?.name },
            ]}
          />
        </TabPane>

        {/* TAB 4: BÁO CÁO THỐNG KÊ */}
        <TabPane tab="Báo cáo Nâng cao" key="4">
          <Row gutter={16} style={{ marginBottom: 20 }}>
            <Col span={8}><Card><Statistic title="Tổng CLB" value={data.clubs.length} /></Card></Col>
            <Col span={8}><Card><Statistic title="Đơn đã duyệt" value={data.applications.filter((a:any)=>a.status==='Approved').length} /></Card></Col>
            <Col span={8}><Card><Statistic title="Đơn từ chối" value={data.applications.filter((a:any)=>a.status==='Rejected').length} /></Card></Col>
          </Row>
          <div style={{ background: '#fff', padding: 20 }}>
            <Chart options={chartOptions} series={chartSeries} type="bar" height={350} />
          </div>
        </TabPane>
      </Tabs>

      {/* MODAL THÊM CLB & ĐƠN MẪU ĐỂ TEST */}
      <Modal title="Thêm CLB & Đăng ký" visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()} width={600}>
        <Form form={form} layout="vertical" onFinish={(v) => {
          const clubId = Date.now();
          const newClub = { id: clubId, name: v.clubName, leader: v.leader };
          const newApp = { ...v, id: clubId + 1, clubId, status: 'Pending', history: [`[${new Date().toLocaleString()}] Tạo đơn đăng ký mới`] };
          saveToLocal({ clubs: [...data.clubs, newClub], applications: [...data.applications, newApp] });
          setIsModalVisible(false);
          form.resetFields();
          message.success('Đã thêm dữ liệu mẫu thành công!');
        }}>
          <Divider orientation="left">Thông tin CLB</Divider>
          <Row gutter={16}>
            <Col span={12}><Form.Item name="clubName" label="Tên CLB" required><Input /></Form.Item></Col>
            <Col span={12}><Form.Item name="leader" label="Chủ nhiệm"><Input /></Form.Item></Col>
          </Row>
          <Divider orientation="left">Thông tin Ứng viên đăng ký</Divider>
          <Row gutter={16}>
            <Col span={12}><Form.Item name="name" label="Họ tên ứng viên" required><Input /></Form.Item></Col>
            <Col span={12}><Form.Item name="email" label="Email" required><Input /></Form.Item></Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}><Form.Item name="phone" label="SĐT"><Input /></Form.Item></Col>
            <Col span={12}><Form.Item name="gender" label="Giới tính"><Radio.Group><Radio value="Nam">Nam</Radio><Radio value="Nữ">Nữ</Radio></Radio.Group></Form.Item></Col>
          </Row>
          <Form.Item name="strength" label="Sở trường"><Input.TextArea /></Form.Item>
        </Form>
      </Modal>

      {/* MODAL NHẬP LÝ DO TỪ CHỐI */}
      <Modal title="Lý do từ chối" visible={isRejectModalVisible} onCancel={() => setIsRejectModalVisible(false)} onOk={() => handleAction('Rejected')}>
        <Input.TextArea rows={4} placeholder="Nhập lý do tại đây..." value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} />
      </Modal>

      {/* MODAL CHUYỂN CLB */}
      <Modal title="Chuyển sang CLB mới" visible={isMoveModalVisible} onCancel={() => setIsMoveModalVisible(false)} onOk={handleMoveClub}>
        <Select style={{ width: '100%' }} placeholder="Chọn CLB đích" onChange={setTargetClubId}>
          {data.clubs.map((c: any) => <Select.Option key={c.id} value={c.id}>{c.name}</Select.Option>)}
        </Select>
      </Modal>
    </Card>
  );
};

export default QuanLyCLB;