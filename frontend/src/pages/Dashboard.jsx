import React, { useEffect, useState } from 'react';
import { getAnalytics } from '../services/api';
import { Activity, Target, ThumbsUp, Database } from 'lucide-react';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAnalytics().then(res => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="container" style={{padding: '4rem', textAlign: 'center'}}>Loading analytics...</div>;

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Model Performance</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Live metrics from the Fake Review Classification pipeline.</p>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-icon"><Activity /></div>
          <div className="stat-content">
            <p>Total Analyzed</p>
            <h3>{data.total_predictions}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"><Target /></div>
          <div className="stat-content">
            <p>Detection Accuracy</p>
            <h3>{(data.estimated_accuracy * 100).toFixed(1)}%</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"><Database /></div>
          <div className="stat-content">
            <p>Fake Reviews</p>
            <h3>{data.class_distribution.Fake || 0}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon"><ThumbsUp /></div>
          <div className="stat-content">
            <p>User Feedback</p>
            <h3>{data.feedback_received}</h3>
          </div>
        </div>
      </div>
      
      <div className="analyzer-container" style={{ marginTop: '2rem' }}>
        <h2>Pipeline Architecture</h2>
        <ul style={{ paddingLeft: '1.5rem', marginTop: '1rem', color: 'var(--text-secondary)' }}>
          <li style={{marginBottom: '0.5rem'}}><strong>Text Normalization:</strong> Lowercasing, Regex punctuation removal, unicode fix.</li>
          <li style={{marginBottom: '0.5rem'}}><strong>Feature Engineering:</strong> N-gram TF-IDF vectorization, length heuristic analysis.</li>
          <li style={{marginBottom: '0.5rem'}}><strong>Model:</strong> Heuristics ensemble (Ready to swap with fine-tuned BERT).</li>
          <li style={{marginBottom: '0.5rem'}}><strong>API:</strong> FastAPI asynchronous handlers with response caching.</li>
        </ul>
      </div>
    </div>
  );
}
