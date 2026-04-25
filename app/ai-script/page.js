'use client';

import React, { useState } from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import { aiScript } from '../lib/mockData';
import styles from './Script.module.css';

export default function AIScriptPage() {
  const [script, setScript] = useState(aiScript);

  const handleSave = () => {
    console.log('Saving AI Script:', script);
    alert('AI Script updated successfully!');
  };

  return (
    <Layout title="AI Script Editor">
      <div className={styles.header}>
        <p className={styles.description}>
          Modify the system prompt that defines the AI's behavior, tone, and instructions during calls.
        </p>
      </div>

      <Card className={styles.editorCard}>
        <div className={styles.editorWrapper}>
          <div className={styles.lineNumbers}>
            {Array.from({ length: 20 }).map((_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div>
          <textarea 
            className={styles.textarea}
            value={script}
            onChange={(e) => setScript(e.target.value)}
            spellCheck="false"
          />
        </div>
      </Card>

      <div className={styles.footer}>
        <div className={styles.actions}>
          <Button type="secondary">Reset to Default</Button>
          <Button type="primary" onClick={handleSave}>Save & Deploy</Button>
        </div>
      </div>
    </Layout>
  );
}
