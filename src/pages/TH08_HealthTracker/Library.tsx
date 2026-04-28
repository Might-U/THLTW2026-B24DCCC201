import React, { useState } from 'react';
import { Card, Row, Col, Input, Select, Tag, Modal, Typography, Space, Empty } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const exerciseData = [
  { id: 1, name: 'Hít đất (Push ups)', muscle: 'Chest', level: 'Dễ', calo: 300, desc: 'Bài tập cơ bản giúp phát triển cơ ngực và bắp tay sau.' },
  { id: 2, name: 'Squat', muscle: 'Legs', level: 'Dễ', calo: 250, desc: 'Tập trung vào cơ đùi trước và cơ mông.' },
  { id: 3, name: 'Plank', muscle: 'Core', level: 'Trung bình', calo: 150, desc: 'Giữ tư thế thẳng người để tăng sức bền cơ bụng.' },
  { id: 4, name: 'Burpees', muscle: 'Full Body', level: 'Khó', calo: 600, desc: 'Bài tập cường độ cao đốt mỡ toàn thân.' },
  { id: 5, name: 'Pull ups', muscle: 'Back', level: 'Khó', calo: 400, desc: 'Hít xà đơn giúp phát triển cơ lưng xô.' },
];

const Library = () => {
  const [searchText, setSearchText] = useState('');
  const [muscleFilter, setMuscleFilter] = useState<string | null>(null);
  const [selectedEx, setSelectedEx] = useState<any>(null);

  const filtered = exerciseData.filter(ex => 
    ex.name.toLowerCase().includes(searchText.toLowerCase()) &&
    (!muscleFilter || ex.muscle === muscleFilter)
  );

  return (
    <div style={{ padding: 24 }}>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <Row gutter={16}>
          <Col span={12}><Input placeholder="Tìm bài tập..." prefix={<SearchOutlined />} onChange={e => setSearchText(e.target.value)} /></Col>
          <Col span={12}>
            <Select 
              placeholder="Lọc nhóm cơ" 
              style={{ width: '100%' }} 
              allowClear 
              onChange={setMuscleFilter}
              options={['Chest', 'Back', 'Legs', 'Core', 'Full Body'].map(m => ({ value: m, label: m }))}
            />
          </Col>
        </Row>

        <Row gutter={[16, 16]}>
          {filtered.length > 0 ? filtered.map(ex => (
            <Col span={8} key={ex.id}>
              <Card hoverable onClick={() => setSelectedEx(ex)}>
                <Title level={5}>{ex.name}</Title>
                <Space style={{ marginBottom: 8 }}>
                  <Tag color="purple">{ex.muscle}</Tag>
                  <Tag color={ex.level === 'Khó' ? 'red' : 'green'}>{ex.level}</Tag>
                </Space>
                <Paragraph type="secondary">{ex.calo} kcal/giờ</Paragraph>
                <Text type="secondary" ellipsis>Bấm để xem chi tiết...</Text>
              </Card>
            </Col>
          )) : <Empty style={{ width: '100%', marginTop: 50 }} />}
        </Row>
      </Space>

      <Modal 
        title={`Hướng dẫn: ${selectedEx?.name}`} 
        visible={!!selectedEx} 
        onCancel={() => setSelectedEx(null)} 
        footer={null}
      >
        {selectedEx && (
          <Space direction="vertical">
            <Tag color="volcano">Đốt cháy {selectedEx.calo} kcal/giờ</Tag>
            <Title level={5}>Mô tả bài tập:</Title>
            <Text>{selectedEx.desc}</Text>
            <Title level={5}>Hướng dẫn thực hiện:</Title>
            <Text>1. Chuẩn bị tư thế đúng...</Text>
            <Text>2. Thực hiện động tác chậm, kiểm soát cơ...</Text>
            <Text>3. Hít thở đều đặn theo nhịp...</Text>
          </Space>
        )}
      </Modal>
    </div>
  );
};

export default Library;