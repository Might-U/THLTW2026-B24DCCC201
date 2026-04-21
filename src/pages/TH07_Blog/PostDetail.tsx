import React, { useEffect, useState } from 'react';
import { useParams, useHistory } from 'umi';
import { Card, Button, Typography, Tag, Divider, Row, Col, Space, Spin } from 'antd';
import { ArrowLeftOutlined, EyeOutlined, ClockCircleOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const PostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const history = useHistory();
  const [post, setPost] = useState<any>(null);
  const [relatedPosts, setRelatedPosts] = useState<any[]>([]);

  useEffect(() => {
    const allPosts = JSON.parse(localStorage.getItem('th07_posts') || '[]');
    const currentPost = allPosts.find((p: any) => p.id.toString() === id);

    if (currentPost) {
      // Tăng view count
      currentPost.viewCount = (currentPost.viewCount || 0) + 1;
      const updatedPosts = allPosts.map((p: any) => p.id.toString() === id ? currentPost : p);
      localStorage.setItem('th07_posts', JSON.stringify(updatedPosts));
      setPost(currentPost);

      // Tìm bài liên quan
      const related = allPosts.filter((p: any) => 
        p.id.toString() !== id && 
        p.status === 'Đã đăng' &&
        p.tags?.some((t: string) => currentPost.tags?.includes(t))
      ).slice(0, 3);
      setRelatedPosts(related);
    }
  }, [id]);

  if (!post) return <div style={{ textAlign: 'center', padding: 50 }}><Spin size="large" /></div>;

  return (
    <div style={{ padding: '24px', maxWidth: 900, margin: '0 auto' }}>
      <Button icon={<ArrowLeftOutlined />} onClick={() => history.push('/bai-thuc-hanh/th07/home')} style={{ marginBottom: 16 }}>
        Quay lại danh sách
      </Button>
      
      <Card cover={<img alt="banner" src={post.imageUrl || 'https://bit.ly/3X8S5Yd'} style={{ maxHeight: 450, objectFit: 'cover' }} />}>
        <Title>{post.title}</Title>
        <Space split={<Divider type="vertical" />} style={{ marginBottom: 20 }}>
          <Text type="secondary"><EyeOutlined /> {post.viewCount} lượt xem</Text>
          <Text type="secondary"><ClockCircleOutlined /> {post.createdAt}</Text>
          <Space>{post.tags?.map((t: string) => <Tag key={t} color="cyan">{t}</Tag>)}</Space>
        </Space>
        
        <Divider />
        <div 
          style={{ fontSize: '17px', lineHeight: '1.8' }}
          dangerouslySetInnerHTML={{ __html: post.content || '' }} 
        />
      </Card>

      {relatedPosts.length > 0 && (
        <>
          <Title level={4} style={{ marginTop: 40 }}>Bài viết liên quan</Title>
          <Row gutter={16}>
            {relatedPosts.map(rp => (
              <Col span={8} key={rp.id}>
                <Card hoverable size="small" title={rp.title} onClick={() => history.push(`/bai-thuc-hanh/th07/post/${rp.id}`)}>
                  <Text type="secondary">{rp.createdAt}</Text>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}
    </div>
  );
};

export default PostDetail;