/**
 * 子应用示例 - 统计面板
 * 这个子应用将展示爬虫统计信息
 */

import React, { useState, useEffect } from 'react';
import { Card, Statistic, Row, Col, Typography } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';

const { Title } = Typography;

export default function SubApp() {
  const [stats, setStats] = useState({
    totalCrawls: 0,
    successRate: 0,
    avgResponseTime: 0,
    todayCrawls: 0,
  });

  useEffect(() => {
    // 模拟数据加载
    setStats({
      totalCrawls: 1234,
      successRate: 98.5,
      avgResponseTime: 1.2,
      todayCrawls: 56,
    });
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>📊 爬虫统计面板</Title>
      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic
              title="总爬取次数"
              value={stats.totalCrawls}
              valueStyle={{ color: '#3f8600' }}
              prefix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="成功率"
              value={stats.successRate}
              precision={2}
              suffix="%"
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="平均响应时间"
              value={stats.avgResponseTime}
              precision={2}
              suffix="s"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="今日爬取"
              value={stats.todayCrawls}
              valueStyle={{ color: '#cf1322' }}
              prefix={<ArrowDownOutlined />}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
