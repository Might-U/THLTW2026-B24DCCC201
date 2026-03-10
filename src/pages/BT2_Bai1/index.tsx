import React, { useState } from 'react';
import { message } from 'antd'; // Chỉ giữ lại message để báo kết quả cho nhanh

const choices = [
  { id: 'keo', name: 'Kéo', emoji: '✌️' },
  { id: 'bua', name: 'Búa', emoji: '✊' },
  { id: 'bao', name: 'Bao', emoji: '✋' },
];

const OanTuTi: React.FC = () => {
  const [playerChoice, setPlayerChoice] = useState<any>(null);
  const [computerChoice, setComputerChoice] = useState<any>(null);
  const [result, setResult] = useState<string>('');
  const [history, setHistory] = useState<any[]>([]);

  const handlePlay = (playerSelection: string) => {
    const randomIndex = Math.floor(Math.random() * 3);
    const computerSelection = choices[randomIndex];
    
    const playerObj = choices.find(c => c.id === playerSelection);
    setPlayerChoice(playerObj);
    setComputerChoice(computerSelection);

    let gameResult = '';
    if (playerSelection === computerSelection.id) {
      gameResult = 'Hòa';
    } else if (
      (playerSelection === 'bua' && computerSelection.id === 'keo') ||
      (playerSelection === 'keo' && computerSelection.id === 'bao') ||
      (playerSelection === 'bao' && computerSelection.id === 'bua')
    ) {
      gameResult = 'Thắng';
    } else {
      gameResult = 'Thua';
    }

    setResult(gameResult);
    setHistory([{ player: playerObj?.name, computer: computerSelection.name, result: gameResult }, ...history]);
  };

  // Hàm xóa lịch sử đây ní
  const clearHistory = () => {
    setHistory([]);
    message.warning('Đã xóa toàn bộ lịch sử ván đấu!');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2 style={{ color: '#333' }}>Bài 1: Trò chơi Oẳn Tù Tì</h2>
      
      <div style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '15px' }}>
        <p>Chơi đi:</p>
        {choices.map((item) => (
          <button 
            key={item.id} 
            onClick={() => handlePlay(item.id)}
            style={{ fontSize: '25px', margin: '0 10px', cursor: 'pointer', padding: '10px' }}
          >
            {item.emoji} {item.name}
          </button>
        ))}
      </div>

      {playerChoice && (
        <div style={{ border: '2px solid blue', padding: '10px', display: 'inline-block' }}>
          <p><b>Bạn:</b> {playerChoice.name} | <b>Máy:</b> {computerChoice.name}</p>
          <h3 style={{ color: result === 'Thắng' ? 'green' : 'red' }}>KẾT QUẢ: {result.toUpperCase()}</h3>
        </div>
      )}

      <hr />
      
      <div style={{ marginTop: '20px' }}>
        <h3>Lịch sử kết quả:</h3>
        <button onClick={clearHistory} style={{ marginBottom: '10px', background: '#ff4d4f', color: 'white', border: 'none', padding: '5px 10px' }}>
          Xóa lịch sử
        </button>
        
        <table border={1} style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
          <thead>
            <tr style={{ background: '#eee' }}>
              <th>Lần chơi</th>
              <th>Người chọn</th>
              <th>Máy chọn</th>
              <th>Kết quả</th>
            </tr>
          </thead>
          <tbody>
            {history.map((h, index) => (
              <tr key={index}>
                <td>{history.length - index}</td>
                <td>{h.player}</td>
                <td>{h.computer}</td>
                <td style={{ fontWeight: 'bold' }}>{h.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OanTuTi;