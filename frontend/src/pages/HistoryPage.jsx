import React, { useEffect, useState } from 'react';
import { getHistory } from '../services/api';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHistory().then(res => {
      setHistory(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="container" style={{padding: '4rem', textAlign: 'center'}}>Loading history...</div>;

  return (
    <div className="container">
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Prediction History</h1>
      
      {history.length === 0 ? (
        <div className="analyzer-container" style={{ textAlign: 'center', padding: '4rem' }}>
          <h2 style={{ color: 'var(--text-secondary)' }}>No predictions yet.</h2>
          <p>Go to the Home page to analyze your first review.</p>
        </div>
      ) : (
        <div className="timeline">
          {history.map(item => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-item-header">
                <div>
                  <span className={`confidence-badge ${item.prediction === 'Fake' ? 'status-fake' : 'status-genuine'}`} style={{ display: 'inline-block', fontSize: '0.875rem', padding: '0.25rem 0.75rem' }}>
                    {item.prediction} ({item.confidence}%)
                  </span>
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  {new Date(item.timestamp).toLocaleString()}
                </div>
              </div>
              <p style={{ marginBottom: '1rem', color: 'var(--text-primary)', fontStyle: 'italic' }}>
                "{item.text}"
              </p>
              <div className="explanation-panel" style={{ margin: 0, padding: '1rem', fontSize: '0.9rem', borderLeftColor: item.prediction === 'Fake' ? 'var(--danger-color)' : 'var(--success-color)' }}>
                {item.explanation}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
