import React, { useState } from 'react';
import { analyzeReview, submitFeedback } from '../services/api';
import { Send, FileText, CheckCircle, XCircle, Trash2, ThumbsUp, ThumbsDown } from 'lucide-react';

export default function Home() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const handleAnalyze = async () => {
    if (text.trim().length < 10) {
      setError('Please paste a longer review to analyze accurately.');
      return;
    }
    
    setLoading(true);
    setError('');
    setResult(null);
    setFeedbackSent(false);

    try {
      const data = await analyzeReview(text);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Analysis failed. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleFeedback = async (isCorrect) => {
    if (!result) return;
    try {
      await submitFeedback(result.id, isCorrect);
      setFeedbackSent(true);
    } catch (err) {
      console.error(err);
    }
  };

  const setSample = () => {
    setText("I bought this 2 months ago and it is literally the worst thing ever. Total scam, broke the second day and customer service ignored me. DO NOT BUY THIS TRASH.");
    setError('');
  };

  const isFake = result?.prediction === 'Fake';

  return (
    <div className="container">
      <div className="hero-section">
        <h1 className="hero-title">Detect Fake Reviews Instantly</h1>
        <p className="hero-subtitle">
          Paste any product or business review below and let our advanced ML model determine its authenticity.
        </p>
      </div>

      <div className="analyzer-container">
        <div className="textarea-wrapper">
          <textarea
            className="review-textarea"
            placeholder="Paste customer review here..."
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if(error) setError('');
            }}
          />
          <div className="char-counter">{text.length} chars</div>
        </div>

        {error && <div style={{ color: 'var(--danger-color)', marginBottom: '1rem' }}>{error}</div>}

        <div className="btn-group">
          <div>
            <button className="btn btn-secondary" style={{ marginRight: '0.5rem' }} onClick={() => setText('')}>
              <Trash2 size={16} /> Clear
            </button>
            <button className="btn btn-secondary" onClick={setSample}>
              <FileText size={16} /> Sample Review
            </button>
          </div>
          
          <button 
            className="btn btn-primary" 
            onClick={handleAnalyze}
            disabled={loading || text.length < 5}
          >
            {loading ? <div className="loader" /> : <Send size={18} />}
            {loading ? 'Analyzing...' : 'Analyze Review'}
          </button>
        </div>

        {result && (
          <div className="result-card">
            <div className="result-header">
              <h2 className="result-title">
                {isFake ? <XCircle color="var(--danger-color)" size={28} /> : <CheckCircle color="var(--success-color)" size={28} />}
                {isFake ? 'Fake Review Detected' : 'Genuine Review'}
              </h2>
              <div className={`confidence-badge ${isFake ? 'status-fake' : 'status-genuine'}`}>
                {result.confidence}% Confidence
              </div>
            </div>

            <div className={`explanation-panel ${isFake ? 'fake' : 'genuine'}`}>
              <strong>Reasoning:</strong> {result.explanation}
            </div>

            <div className="feedback-section">
              <span className="feedback-text">Was this prediction helpful?</span>
              {!feedbackSent ? (
                <>
                  <button className="btn btn-secondary" onClick={() => handleFeedback(true)}>
                    <ThumbsUp size={16} /> Yes
                  </button>
                  <button className="btn btn-secondary" onClick={() => handleFeedback(false)}>
                    <ThumbsDown size={16} /> No
                  </button>
                </>
              ) : (
                <span style={{ color: 'var(--success-color)', fontWeight: 500 }}>Thanks for your feedback!</span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
