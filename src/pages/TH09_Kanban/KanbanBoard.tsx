import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Tag, Typography, message } from 'antd';

const { Title, Text } = Typography;

const KanbanBoard = () => {
  const [tasks, setTasks] = useState<any[]>([]);
  const columns = ['Cần làm', 'Đang làm', 'Hoàn thành'];

  useEffect(() => {
    const saved = localStorage.getItem('th09_tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  const onDragStart = (e: any, id: number) => {
    e.dataTransfer.setData('taskId', id);
  };

  const onDrop = (e: any, newStatus: string) => {
    const id = e.dataTransfer.getData('taskId');
    const updatedTasks = tasks.map(t => t.id.toString() === id ? { ...t, status: newStatus } : t);
    setTasks(updatedTasks);
    localStorage.setItem('th09_tasks', JSON.stringify(updatedTasks));
    message.success(`Đã chuyển sang ${newStatus}`);
  };

  return (
    <div style={{ padding: 24, background: '#f0f2f5', minHeight: '80vh' }}>
      <Row gutter={16}>
        {columns.map(col => (
          <Col span={8} key={col}>
            <div 
              onDragOver={(e) => e.preventDefault()} 
              onDrop={(e) => onDrop(e, col)}
              style={{ background: '#ebecf0', padding: 8, borderRadius: 8, minHeight: 500 }}
            >
              <Title level={5} style={{ padding: '8px 0', textAlign: 'center' }}>{col.toUpperCase()}</Title>
              {tasks.filter(t => t.status === col).map(task => (
                <Card
                  key={task.id}
                  draggable
                  onDragStart={(e) => onDragStart(e, task.id)}
                  style={{ marginBottom: 8, cursor: 'move' }}
                  size="small"
                >
                  <div style={{ fontWeight: 'bold' }}>{task.name}</div>
                  <Tag color={task.priority === 'Cao' ? 'red' : 'blue'}>{task.priority}</Tag>
                  <div style={{ fontSize: '12px', marginTop: 4 }}>📅 {task.deadline}</div>
                </Card>
              ))}
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default KanbanBoard;