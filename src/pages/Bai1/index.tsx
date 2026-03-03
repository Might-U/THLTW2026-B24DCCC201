import React, { useState, useEffect } from 'react';
import { Card, Input, Button, Typography, message, Space } from 'antd';

const { Title, Text } = Typography;

const GuessNumber: React.FC = () => {
  const [target, setTarget] = useState<number>(0);
  const [guess, setGuess] = useState<string>('');
  const [attempts, setAttempts] = useState<number>(10);
  const [history, setHistory] = useState<number[]>([]);
  const [gameOver, setGameOver] = useState<boolean>(false);

  // Khởi tạo số ngẫu nhiên khi vào trang
  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    setTarget(Math.floor(Math.random() * 100) + 1);
    setAttempts(10);
    setHistory([]);
    setGuess('');
    setGameOver(false);
  };

  const handleGuess = () => {
    const num = parseInt(guess);
    if (isNaN(num) || num < 1 || num > 100) {
      message.warning('Vui lòng nhập số từ 1 đến 100!');
      return;
    }

    const newAttempts = attempts - 1;
    setAttempts(newAttempts);
    setHistory([num, ...history]);

    if (num === target) {
      message.success('Chúc mừng! Bạn đã đoán đúng!');
      setGameOver(true);
    } else if (newAttempts === 0) {
      message.error(`Bạn đã hết lượt! Số đúng là ${target}`);
      setGameOver(true);
    } else if (num < target) {
      message.info('Bạn đoán quá thấp!');
    } else {
      message.info('Bạn đoán quá cao!');
    }
    setGuess('');
  };

  return (
    <Card title="Bài 1: Trò chơi đoán số (1-100)" style={{ maxWidth: 500, margin: '20px auto' }}>
      <Space direction="vertical" style={{ width: '100%' }}>
        <Text strong>Số lượt còn lại: {attempts}</Text>
        
        <Input 
          type="number" 
          value={guess} 
          placeholder="Nhập số bạn đoán..."
          onChange={(e) => setGuess(e.target.value)}
          disabled={gameOver}
          onPressEnter={handleGuess}
        />

        <Button type="primary" onClick={handleGuess} disabled={gameOver} block>
          Đoán
        </Button>

        {gameOver && (
          <Button onClick={resetGame} block>Chơi lại</Button>
        )}

        <div style={{ marginTop: 20 }}>
          <Text italic>Lịch sử đoán: {history.join(', ')}</Text>
        </div>
      </Space>
    </Card>
  );
};

export default GuessNumber;