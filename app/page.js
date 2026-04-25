'use client';

import React from 'react';
import Layout from './components/Layout';
import Card from './components/Card';
import Table from './components/Table';
import Badge from './components/Badge';
import { stats, recentCalls } from './lib/mockData';
import styles from './Dashboard.module.css';

export default function DashboardPage() {
  const columns = [
    { key: 'caller', label: 'Caller Number' },
    { key: 'booking', label: 'Booking #' },
    { key: 'people', label: 'People' },
    { key: 'outside', label: 'Outside Seating', render: (val) => <Badge type={val}>{val}</Badge> },
    { key: 'time', label: 'Time' },
    { key: 'status', label: 'Status', render: (val) => <Badge type={val}>{val}</Badge> },
  ];

  return (
    <Layout title="Dashboard">
      <div className={styles.statsGrid}>
        {stats.map((stat, index) => (
          <Card key={index} className={styles.statCard}>
            <p className={styles.statLabel}>{stat.label}</p>
            <div className={styles.statValueRow}>
              <h2 className={styles.statValue}>{stat.value}</h2>
              <span className={`${styles.statChange} ${stat.status === 'up' ? styles.up : styles.down}`}>
                {stat.change}
                {stat.status === 'up' ? ' ↑' : ' ↓'}
              </span>
            </div>
          </Card>
        ))}
      </div>

      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Recent Calls</h2>
        <button className={styles.viewAllBtn}>View All Logs</button>
      </div>

      <Card>
        <Table columns={columns} data={recentCalls} />
      </Card>
    </Layout>
  );
}
