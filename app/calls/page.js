'use client';

import React, { useState } from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Table from '../components/Table';
import Badge from '../components/Badge';
import Button from '../components/Button';
import { callLogs } from '../lib/mockData';
import styles from './Calls.module.css';

export default function CallLogsPage() {
  const [search, setSearch] = useState('');
  const [date, setDate] = useState('');

  const filteredLogs = callLogs.filter(log => 
    log.caller.includes(search) || log.booking.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: 'caller', label: 'Caller Number' },
    { key: 'booking', label: 'Booking #' },
    { key: 'people', label: 'People' },
    { key: 'outside', label: 'Outside', render: (val) => <Badge type={val}>{val}</Badge> },
    { key: 'time', label: 'Date & Time' },
    { key: 'status', label: 'Status', render: (val) => <Badge type={val}>{val}</Badge> },
  ];

  return (
    <Layout title="Call Logs">
      <Card className={styles.filterCard}>
        <div className={styles.filters}>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Search</label>
            <input 
              type="text" 
              placeholder="Search by number or booking..." 
              className={styles.input}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Filter by Date</label>
            <input 
              type="date" 
              className={styles.input}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <Button type="primary">Filter</Button>
        </div>
      </Card>

      <Card>
        <Table columns={columns} data={filteredLogs} />
        <div className={styles.pagination}>
          <span className={styles.resultsCount}>Showing {filteredLogs.length} results</span>
          <div className={styles.pageBtns}>
            <Button type="secondary" size="sm" disabled>Previous</Button>
            <Button type="secondary" size="sm">Next</Button>
          </div>
        </div>
      </Card>
    </Layout>
  );
}
