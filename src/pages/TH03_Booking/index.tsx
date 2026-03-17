import React, { useState, useEffect } from 'react';
import { Card, Tabs } from 'antd';
import SetupTab from './components/SetupTab';
import BookingTab from './components/BookingTab';
import AdminTab from './components/AdminTab';
import ReportTab from './components/ReportTab';

const BookingSystem = () => {
  const [data, setData] = useState({ employees: [], services: [], bookings: [] });

  // Load và lưu dữ liệu tập trung tại đây
  useEffect(() => {
    const saved = localStorage.getItem('booking_data_th03');
    if (saved) setData(JSON.parse(saved));
  }, []);

  const updateGlobalData = (newData: any) => {
    setData(newData);
    localStorage.setItem('booking_data_th03', JSON.stringify(newData));
  };

  return (
    <Card title="Hệ thống Đặt lịch Hẹn">
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="1. Thiết lập" key="1">
          <SetupTab data={data} onUpdate={updateGlobalData} />
        </Tabs.TabPane>
        <Tabs.TabPane tab="2. Đặt lịch" key="2">
          <BookingTab data={data} onUpdate={updateGlobalData} />
        </Tabs.TabPane>
        <Tabs.TabPane tab="3. Quản trị" key="3">
          <AdminTab data={data} onUpdate={updateGlobalData} />
        </Tabs.TabPane>
        <Tabs.TabPane tab="4. Báo cáo" key="4">
          <ReportTab data={data} />
        </Tabs.TabPane>
      </Tabs>
    </Card>
  );
};

export default BookingSystem;