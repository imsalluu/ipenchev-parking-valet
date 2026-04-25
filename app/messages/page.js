'use client';

import React from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Table from '../components/Table';
import Badge from '../components/Badge';
import { messages } from '../lib/mockData';
import styles from './Messages.module.css';

export default function MessagesPage() {
  const columns = [
    { key: 'content', label: 'Message Content', width: '60%' },
    { key: 'time', label: 'Time' },
    { key: 'status', label: 'Status', render: (val) => <Badge type={val}>{val}</Badge> },
  ];

  return (
    <Layout title="Sent Messages">
      <div className={styles.header}>
        <p className={styles.description}>A list of all automated SMS and WhatsApp messages sent to customers.</p>
      </div>

      <Card>
        <Table columns={columns} data={messages} />
      </Card>
    </Layout>
  );
}
