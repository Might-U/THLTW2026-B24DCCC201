import React, { useState, useEffect } from 'react';
import { Card, Tabs, Button, Table, Modal, Form, Input, Select, message, Space, InputNumber, Divider, Row, Col } from 'antd';

const { TabPane } = Tabs;

const QuanLyVanBang = () => {
  const [data, setData] = useState<any>({
    soHieuVanBang: [], 
    cauHinhTruong: [], 
    danhSachVanBang: [],
    luotTraCuu: 0
  });

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [searchForm] = Form.useForm();
  const [configForm] = Form.useForm();
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('th04_vanbang_data');
    if (saved) setData(JSON.parse(saved));
  }, []);

  const saveToLocal = (newData: any) => {
    setData(newData);
    localStorage.setItem('th04_vanbang_data', JSON.stringify(newData));
  };

  const handleAddTruong = (values: any) => {
    const newData = { ...data, cauHinhTruong: [...data.cauHinhTruong, values] };
    saveToLocal(newData);
    configForm.resetFields();
    message.success('Da them truong thong tin vao bieu mau');
  };

  const handleSaveVanBang = (values: any) => {
    const namHienTai = values.namTotNghiep;
    let danhSachSoMoi = [...data.soHieuVanBang];
    let soVaoSoMoi = 1;

    const indexSo = danhSachSoMoi.findIndex((s: any) => s.nam === namHienTai);
    if (indexSo !== -1) {
      soVaoSoMoi = danhSachSoMoi[indexSo].currentNo + 1;
      danhSachSoMoi[indexSo].currentNo = soVaoSoMoi;
    } else {
      danhSachSoMoi.push({ nam: namHienTai, currentNo: 1 });
    }

    const newVB = { ...values, id: Date.now(), soVaoSo: soVaoSoMoi };
    const newData = { 
      ...data, 
      danhSachVanBang: [...data.danhSachVanBang, newVB],
      soHieuVanBang: danhSachSoMoi 
    };
    saveToLocal(newData);
    setIsModalVisible(false);
    form.resetFields();
    message.success(`Cap bang thanh cong! So vao so cua sinh vien la: ${soVaoSoMoi}`);
  };

  const handleSearch = (values: any) => {
    const params = Object.keys(values).filter(key => values[key] !== undefined && values[key] !== '');
    if (params.length < 2) {
      message.error('Vui long nhap it nhat 2 thong tin de tim kiem!');
      return;
    }

    const filtered = data.danhSachVanBang.filter((vb: any) => {
      return params.every(key => String(vb[key]).toLowerCase().includes(String(values[key]).toLowerCase()));
    });

    setResults(filtered);
    saveToLocal({ ...data, luotTraCuu: data.luotTraCuu + 1 });
  };

  return (
    <Card title="He thong Quan ly Van bang Tot nghiep" style={{ margin: 20 }}>
      <Tabs defaultActiveKey="1">
        
        {/* TAB 1: CAU HINH BIEU MAU */}
        <TabPane tab="Cai dat bieu mau" key="1">
          <Form form={configForm} onFinish={handleAddTruong} layout="inline" style={{ marginBottom: 20 }}>
            <Form.Item name="name" label="Ten truong (Vd: Noi sinh)" required><Input /></Form.Item>
            <Form.Item name="type" label="Kieu du lieu" required>
              <Select style={{ width: 120 }}>
                <Select.Option value="String">Chu (String)</Select.Option>
                <Select.Option value="Number">So (Number)</Select.Option>
                <Select.Option value="Date">Ngay (Date)</Select.Option>
              </Select>
            </Form.Item>
            <Button type="primary" htmlType="submit">Them truong</Button>
          </Form>
          <Table 
            dataSource={data.cauHinhTruong} 
            columns={[{ title: 'Ten truong', dataIndex: 'name' }, { title: 'Kieu du lieu', dataIndex: 'type' }]} 
            size="small" pagination={false} 
          />
        </TabPane>

        {/* TAB 2: QUAN LY CAP BANG */}
        <TabPane tab="Danh sach Van bang" key="2">
          <Button type="primary" onClick={() => setIsModalVisible(true)} style={{ marginBottom: 16 }}>
            Cap moi van bang
          </Button>
          <Table 
            dataSource={data.danhSachVanBang} 
            columns={[
              { title: 'So vao so', dataIndex: 'soVaoSo' },
              { title: 'Ho ten', dataIndex: 'hoTen' },
              { title: 'Ma SV', dataIndex: 'maSV' },
              { title: 'Nam TN', dataIndex: 'namTotNghiep' }
            ]} 
          />
          
          <Modal title="Thong tin van bang moi" visible={isModalVisible} onCancel={() => setIsModalVisible(false)} onOk={() => form.submit()}>
            <Form form={form} onFinish={handleSaveVanBang} layout="vertical">
              <Row gutter={16}>
                <Col span={12}><Form.Item name="hoTen" label="Ho va ten" required><Input /></Form.Item></Col>
                <Col span={12}><Form.Item name="maSV" label="Ma sinh vien" required><Input /></Form.Item></Col>
              </Row>
              <Row gutter={16}>
                <Col span={12}><Form.Item name="namTotNghiep" label="Nam tot nghiep" required><InputNumber style={{ width: '100%' }} /></Form.Item></Col>
                <Col span={12}><Form.Item label="So vao so"><Input disabled placeholder="Tu dong tang" /></Form.Item></Col>
              </Row>
              <Divider orientation="left" plain>Thong tin phu luc (Cau hinh dong)</Divider>
              {/* Render dong cac truong da cau hinh o Tab 1 */}
              {data.cauHinhTruong.map((t: any) => (
                <Form.Item key={t.name} name={t.name} label={t.name}>
                  {t.type === 'Number' ? <InputNumber style={{ width: '100%' }} /> : <Input />}
                </Form.Item>
              ))}
            </Form>
          </Modal>
        </TabPane>

        {/* TAB 3: TRA CUU */}
        <TabPane tab="Tra cuu van bang" key="3">
          <Card size="small" style={{ marginBottom: 20, background: '#fafafa' }}>
            <Form form={searchForm} onFinish={handleSearch} layout="vertical">
              <Row gutter={16}>
                <Col span={6}><Form.Item name="maSV" label="Ma sinh vien"><Input /></Form.Item></Col>
                <Col span={6}><Form.Item name="hoTen" label="Ho ten"><Input /></Form.Item></Col>
                <Col span={6}><Form.Item name="soVaoSo" label="So vao so"><Input /></Form.Item></Col>
                <Col span={6}><Form.Item label=" "><Button type="primary" htmlType="submit" block>Tra cuu</Button></Form.Item></Col>
              </Row>
            </Form>
            <p style={{ fontSize: 12, color: '#888' }}>* Nhap it nhat 2 thong tin de tra cuu. Tong luot tra cuu: {data.luotTraCuu}</p>
          </Card>
          <Table dataSource={results} columns={[{ title: 'Ho ten', dataIndex: 'hoTen' }, { title: 'Ma SV', dataIndex: 'maSV' }, { title: 'So vao so', dataIndex: 'soVaoSo' }]} />
        </TabPane>

      </Tabs>
    </Card>
  );
};

export default QuanLyVanBang;