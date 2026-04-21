import React, { useState, useEffect, useMemo } from 'react';
import { Card, Row, Col, Input, Tag, Pagination, Typography, Space, Empty } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useHistory } from 'umi';
import { debounce } from 'lodash'; 

const { Title, Paragraph } = Typography;

const BlogHome = () => {
  const history = useHistory();
  const [posts, setPosts] = useState<any[]>([]);
  const [searchText, setSearchText] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const saved = localStorage.getItem('th07_posts');
    if (saved) {
      setPosts(JSON.parse(saved).filter((p: any) => p.status === 'Đã đăng'));
    }
  }, []);

  const handleSearch = useMemo(() => debounce((val: string) => {
    setSearchText(val);
    setCurrentPage(1);
  }, 300), []);

  const filteredPosts = posts.filter(p => p.title?.toLowerCase().includes(searchText.toLowerCase()));
  const pageSize = 9;
  const pagedPosts = filteredPosts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div style={{ padding: 24 }}>
      <Title level={2} style={{ textAlign: 'center' }}>BLOG CÁ NHÂN</Title>
      <Input size="large" placeholder="Tìm kiếm bài viết..." prefix={<SearchOutlined />} onChange={e => handleSearch(e.target.value)} style={{ marginBottom: 24 }} />
      <Row gutter={[24, 24]}>
        {pagedPosts.length > 0 ? pagedPosts.map(post => (
          <Col xs={24} sm={12} lg={8} key={post.id}>
            <Card hoverable cover={<img alt="c" src={post.imageUrl || 'https://bit.ly/3X8S5Yd'} style={{height: 200, objectFit: 'cover'}} />} onClick={() => history.push(`/bai-thuc-hanh/th07/post/${post.id}`)}>
              <Card.Meta title={post.title} description={<Paragraph ellipsis={{ rows: 2 }}>{post.content?.replace(/<[^>]*>/g, '')}</Paragraph>} />
              <div style={{ marginTop: 12 }}>{post.tags?.map((t: any) => <Tag color="blue" key={t}>{t}</Tag>)}</div>
            </Card>
          </Col>
        )) : <Col span={24}><Empty description="Chưa có bài viết nào" /></Col>}
      </Row>
      <Pagination current={currentPage} total={filteredPosts.length} pageSize={pageSize} onChange={setCurrentPage} style={{ textAlign: 'center', marginTop: 24 }} hideOnSinglePage />
    </div>
  );
};

export default BlogHome;