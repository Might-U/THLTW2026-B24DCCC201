import React, { useState, useMemo } from 'react';
import { Table, Tag, Input, Select, Space, Card, InputNumber } from 'antd';
import { useModel } from 'umi';

const { Search } = Input;

const ProductList: React.FC = () => {
  // Lấy dữ liệu từ Model chung đã tạo ở bước trước
  const { products } = useModel('useProductOrderModel');
  
  // State phục vụ việc tìm kiếm và lọc
  const [searchText, setSearchText] = useState('');
  const [filterCategory, setFilterCategory] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string | null>(null);

  // Logic Lọc dữ liệu (Yêu cầu 3)
  const filteredData = useMemo(() => {
    return products.filter((item: any) => {
      const matchName = item.name.toLowerCase().includes(searchText.toLowerCase());
      const matchCategory = filterCategory ? item.category === filterCategory : true;
      
      let status = 'Còn hàng';
      if (item.quantity === 0) status = 'Hết hàng';
      else if (item.quantity <= 10) status = 'Sắp hết';
      const matchStatus = filterStatus ? status === filterStatus : true;

      return matchName && matchCategory && matchStatus;
    });
  }, [products, searchText, filterCategory, filterStatus]);

  const columns = [
    { title: 'STT', render: (_: any, __: any, index: number) => index + 1, width: 70 },
    { title: 'Tên sản phẩm', dataIndex: 'name', key: 'name', sorter: (a: any, b: any) => a.name.localeCompare(b.name) },
    { title: 'Danh mục', dataIndex: 'category', key: 'category' },
    { 
      title: 'Giá', 
      dataIndex: 'price', 
      render: (val: number) => val.toLocaleString('vi-VN'),
      sorter: (a: any, b: any) => a.price - b.price 
    },
    { title: 'Số lượng', dataIndex: 'quantity', key: 'quantity', sorter: (a: any, b: any) => a.quantity - b.quantity },
    {
      title: 'Trạng thái',
      key: 'status',
      render: (_: any, record: any) => {
        // Logic hiển thị Tag màu (Yêu cầu 1)
        if (record.quantity === 0) return <Tag color="error">Hết hàng</Tag>;
        if (record.quantity <= 10) return <Tag color="warning">Sắp hết</Tag>;
        return <Tag color="success">Còn hàng</Tag>;
      },
    },
    {
      title: 'Thao tác',
      render: () => <a>Sửa</a>, // Bạn có thể thêm Modal sửa tại đây
    },
  ];

  return (
    <Card>
      <Space style={{ marginBottom: 16, flexWrap: 'wrap' }}>
        <Search
          placeholder="Tìm tên sản phẩm..."
          onSearch={(value) => setSearchText(value)}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 200 }}
        />
        <Select
          placeholder="Lọc danh mục"
          allowClear
          options={[
            { value: 'Laptop', label: 'Laptop' },
            { value: 'Điện thoại', label: 'Điện thoại' },
            { value: 'Phụ kiện', label: 'Phụ kiện' },
          ]}
          onChange={(val) => setFilterCategory(val)}
          style={{ width: 150 }}
        />
        <Select
          placeholder="Lọc trạng thái"
          allowClear
          options={[
            { value: 'Còn hàng', label: 'Còn hàng' },
            { value: 'Sắp hết', label: 'Sắp hết' },
            { value: 'Hết hàng', label: 'Hết hàng' },
          ]}
          onChange={(val) => setFilterStatus(val)}
          style={{ width: 150 }}
        />
      </Space>

      <Table
        columns={columns}
        dataSource={filteredData}
        rowKey="id"
        pagination={{ pageSize: 5 }} // Phân trang 5 dòng/trang (Yêu cầu 1)
      />
    </Card>
  );
};

export default ProductList;