'use client';

import React, { useState } from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import { settings } from '../lib/mockData';
import styles from './Settings.module.css';

export default function SettingsPage() {
  const [formData, setFormData] = useState(settings);

  const handleQuestionChange = (index, value) => {
    const newQuestions = [...formData.questions];
    newQuestions[index] = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const handleSave = () => {
    console.log('Saving settings:', formData);
    alert('Settings saved successfully!');
  };

  return (
    <Layout title="System Settings">
      <Card className={styles.settingsCard}>
        <div className={styles.formSection}>
          <h3 className={styles.sectionTitle}>General Configuration</h3>
          <div className={styles.formGroup}>
            <label className={styles.label}>Destination Phone Number</label>
            <input 
              type="text" 
              className={styles.input}
              value={formData.destinationPhoneNumber}
              onChange={(e) => setFormData({ ...formData, destinationPhoneNumber: e.target.value })}
            />
            <p className={styles.hint}>The number where calls will be forwarded or notifications sent.</p>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>System Language</label>
            <select 
              className={styles.select}
              value={formData.language}
              onChange={(e) => setFormData({ ...formData, language: e.target.value })}
            >
              <option value="English">English</option>
              <option value="French">French</option>
            </select>
          </div>
        </div>

        <div className={styles.formSection}>
          <h3 className={styles.sectionTitle}>AI Interview Questions</h3>
          <p className={styles.description}>Customize the questions the AI assistant asks during the call.</p>
          
          {formData.questions.map((question, index) => (
            <div key={index} className={styles.formGroup}>
              <label className={styles.label}>Question {index + 1}</label>
              <input 
                type="text" 
                className={styles.input}
                value={question}
                onChange={(e) => handleQuestionChange(index, e.target.value)}
              />
            </div>
          ))}
          
          <Button type="secondary" size="sm" className={styles.addBtn}>+ Add Question</Button>
        </div>

        <div className={styles.footer}>
          <Button type="primary" onClick={handleSave}>Save Changes</Button>
        </div>
      </Card>
    </Layout>
  );
}
