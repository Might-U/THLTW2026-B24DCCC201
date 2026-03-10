import React, { useState, useEffect } from 'react';
import { message, Card, Tabs } from 'antd';

const { TabPane } = Tabs;

const NganHangCauHoi = () => {
  // Khoi tao du lieu danh muc mac dinh
  const [data, setData] = useState<any>({
    subjects: [
      { maMon: 'INT101', tenMon: 'Cấu trúc dữ liệu', tinChi: 3 },
      { maMon: 'INT102', tenMon: 'Cơ sở dữ liệu', tinChi: 3 },
      { maMon: 'INT103', tenMon: 'Lập trình Web', tinChi: 2 },
    ],
    categories: ['Tổng quan', 'Chuyên sâu', 'Thực hành'],
    questions: [],
    exams: []
  });

  const [activeTab, setActiveTab] = useState('1');

  // Load du lieu tu localStorage khi khoi chay
  useEffect(() => {
    const saved = localStorage.getItem('ngan_hang_data_bt2');
    if (saved) {
      setData(JSON.parse(saved));
    }
  }, []);

  const handleSaveToLocal = (newData: any) => {
    setData(newData);
    localStorage.setItem('ngan_hang_data_bt2', JSON.stringify(newData));
  };

  // Xu ly luu cau hoi moi vao ngan hang
  const onAddQuestion = (e: any) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const content = form.get('content') as string;

    if (!content.trim()) {
      message.error('Noi dung cau hoi khong duoc de trong!');
      return;
    }

    const newQ = {
      id: Date.now(),
      content: content,
      subject: form.get('subject'),
      level: form.get('level'),
      category: form.get('category'),
    };

    const updatedData = { ...data, questions: [...data.questions, newQ] };
    handleSaveToLocal(updatedData);
    e.target.reset();
    message.success('Da luu cau hoi thanh cong!');
  };

  // Logic tao de thi tu dong dua tren cau truc
  const onGenerateExam = (e: any) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const selectedSub = form.get('ex_subject');
    const nDe = Number(form.get('n_de'));
    const nTB = Number(form.get('n_tb'));
    const nKho = Number(form.get('n_kho'));

    const pool = data.questions.filter((q: any) => q.subject === selectedSub);
    
    const pickRandom = (list: any[], count: number) => {
      if (list.length < count) return null;
      return [...list].sort(() => 0.5 - Math.random()).slice(0, count);
    };

    const resDe = pickRandom(pool.filter((q: any) => q.level === 'Dễ'), nDe);
    const resTB = pickRandom(pool.filter((q: any) => q.level === 'Trung bình'), nTB);
    const resKho = pickRandom(pool.filter((q: any) => q.level === 'Khó'), nKho);

    if (!resDe || !resTB || !resKho) {
      message.error('Ngan hang khong du cau hoi de tao de theo yeu cau!');
      return;
    }

    const newExam = {
      id: `EXAM-${Date.now()}`,
      subject: selectedSub,
      questions: [...resDe, ...resTB, ...resKho]
    };

    handleSaveToLocal({ ...data, exams: [newExam, ...data.exams] });
    message.success('Da tao de thi moi!');
  };

  return (
    <Card title="Quan ly Ngan hang cau hoi tu luan" style={{ margin: '20px' }}>
      <Tabs activeKey={activeTab} onChange={setActiveTab}>
        
        {/* Phan quan ly ngan hang */}
        <TabPane tab="Ngan hang cau hoi" key="1">
          <form onSubmit={onAddQuestion} style={{ marginBottom: '30px', padding: '15px', border: '1px solid #f0f0f0' }}>
            <h4>Them moi cau hoi</h4>
            <div style={{ marginBottom: '10px' }}>
              <label>Noi dung:</label><br />
              <textarea name="content" style={{ width: '100%' }} rows={3} placeholder="Nhap cau hoi..." />
            </div>
            <div style={{ display: 'flex', gap: '15px', marginBottom: '10px' }}>
              <select name="subject">
                {data.subjects.map((s: any) => <option key={s.maMon} value={s.tenMon}>{s.tenMon}</option>)}
              </select>
              <select name="level">
                <option value="Dễ">Dễ</option>
                <option value="Trung bình">Trung bình</option>
                <option value="Khó">Khó</option>
                <option value="Rất khó">Rất khó</option>
              </select>
              <select name="category">
                {data.categories.map((c: any) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <button type="submit" style={{ cursor: 'pointer' }}>Luu cau hoi</button>
          </form>

          <table border={1} style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#fafafa' }}>
                <th style={{ padding: '10px' }}>Noi dung</th>
                <th style={{ padding: '10px' }}>Mon hoc</th>
                <th style={{ padding: '10px' }}>Muc do</th>
                <th style={{ padding: '10px' }}>Xoa</th>
              </tr>
            </thead>
            <tbody>
              {data.questions.map((q: any) => (
                <tr key={q.id}>
                  <td style={{ padding: '10px' }}>{q.content}</td>
                  <td style={{ padding: '10px' }}>{q.subject}</td>
                  <td style={{ padding: '10px' }}>{q.level}</td>
                  <td style={{ padding: '10px', textAlign: 'center' }}>
                    <button onClick={() => {
                      const updated = data.questions.filter((i: any) => i.id !== q.id);
                      handleSaveToLocal({ ...data, questions: updated });
                    }} style={{ color: 'red', cursor: 'pointer' }}>Xoa</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TabPane>

        {/* Phan tao de thi */}
        <TabPane tab="Tao de thi tu dong" key="2">
          <form onSubmit={onGenerateExam} style={{ padding: '15px', border: '1px solid #f0f0f0', marginBottom: '30px' }}>
            <h4>Cau truc de thi</h4>
            <div style={{ display: 'grid', gap: '15px' }}>
              <div>
                Mon hoc: <select name="ex_subject">
                  {data.subjects.map((s: any) => <option key={s.maMon} value={s.tenMon}>{s.tenMon}</option>)}
                </select>
              </div>
              <div>So cau De: <input type="number" name="n_de" defaultValue={1} min={0} /></div>
              <div>So cau TB: <input type="number" name="n_tb" defaultValue={1} min={0} /></div>
              <div>So cau Kho: <input type="number" name="n_kho" defaultValue={1} min={0} /></div>
              <button type="submit" style={{ width: '120px', padding: '8px', background: '#1890ff', color: '#fff', border: 'none', cursor: 'pointer' }}>
                Tao de
              </button>
            </div>
          </form>

          <h4>Danh sach de thi da luu</h4>
          {data.exams.map((ex: any) => (
            <div key={ex.id} style={{ border: '1px solid #eee', padding: '15px', marginBottom: '10px', borderRadius: '5px' }}>
              <p><strong>Ma de: {ex.id}</strong> - Mon: {ex.subject}</p>
              <ul>
                {ex.questions.map((q: any, i: number) => (
                  <li key={i}>{q.content} ({q.level})</li>
                ))}
              </ul>
            </div>
          ))}
        </TabPane>
      </Tabs>
    </Card>
  );
};

export default NganHangCauHoi;