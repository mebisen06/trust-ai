import React, { useState } from 'react';
import { analyzeReview, submitFeedback } from '../services/api';
import { ShieldCheck, CheckCircle, AlertTriangle, ThumbsUp, ThumbsDown, BarChart2 } from 'lucide-react';
import './Home.css';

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

  const setGenuineSample = () => {
    setText("I highly recommend this clinical platform. The level of detail and responsiveness from the staff was unparalleled.");
    setError('');
  };

  const setFakeSample = () => {
    setText("I bought this 2 months ago and it is literally the worst thing ever. Total scam, broke the second day and customer service ignored me. DO NOT BUY THIS TRASH.");
    setError('');
  };

  const isFake = result?.prediction === 'Fake';
  
  // Calculate stroke dashoffset for the SVG meter (circumference = 283)
  const confidence = result ? result.confidence : 0;
  const strokeDashoffset = 283 - (283 * confidence) / 100;

  return (
    <div className="home-main">
      <section className="hero-section">
        <h1 className="hero-title">
          The Digital Jurist for <span className="highlight-text">Clinical Truth.</span>
        </h1>
        <p className="hero-subtitle">
          Apply industrial-grade linguistic analysis to detect deceptions and inconsistencies in user-generated health reviews.
        </p>
      </section>

      <div className="content-grid">
        {/* Left Column: Input Area */}
        <div className="left-column">
          <div className="analysis-canvas">
            <div className="canvas-header">
              <span className="canvas-title">Analysis Canvas</span>
              <div className="canvas-actions">
                <button className="clear-btn" onClick={() => setText('')}>
                  Clear
                </button>
              </div>
            </div>
            <textarea
              className="review-textarea"
              placeholder="Paste the clinical review or testimonial here for deception analysis..."
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (error) setError('');
              }}
            />
            {error && <div style={{ color: 'var(--danger-color)', padding: '0 2rem 1rem' }}>{error}</div>}
            <div className="canvas-footer">
              <span className="char-counter">
                Characters: <span className={text.length > 0 ? "active" : ""}>{text.length}</span> / 5,000
              </span>
              <button 
                className="analyze-btn"
                onClick={handleAnalyze}
                disabled={loading || text.length < 5}
              >
                {loading ? <div className="loader" style={{width: 18, height: 18, border: '2px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite'}} /> : <ShieldCheck size={18} />}
                {loading ? 'Analyzing...' : 'Analyze Review'}
              </button>
            </div>
          </div>

          {/* Shortcuts */}
          <div className="shortcuts">
            <h3 className="shortcuts-title">Sample Review Benchmarks</h3>
            <div className="shortcuts-grid">
              <button className="sample-btn sample-genuine" onClick={setGenuineSample}>
                <div className="sample-icon">
                  <CheckCircle size={20} />
                </div>
                <div>
                  <div className="sample-btn-title">Genuine Clinical Case</div>
                  <div className="sample-btn-desc">High detail density, specific medical terminology...</div>
                </div>
              </button>
              <button className="sample-btn sample-synthetic" onClick={setFakeSample}>
                <div className="sample-icon">
                  <AlertTriangle size={20} />
                </div>
                <div>
                  <div className="sample-btn-title">Synthetic Review</div>
                  <div className="sample-btn-desc">Generic emotional markers, repetitive syntax...</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: AI Workspace */}
        <div className="right-column">
          <div className="workspace-container">
            {result ? (
              <div className="result-view">
                <div className="verdict-header">
                  <div className="verdict-badge">
                    <span className={`pulse-dot ${isFake ? 'fake' : 'genuine'}`}></span>
                    <span className="verdict-text">Verdict: {isFake ? 'Synthetic' : 'Genuine'}</span>
                  </div>
                  
                  <div className="meter-container">
                    <svg className="meter-donut" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" className="meter-bg" />
                      <circle 
                        cx="50" 
                        cy="50" 
                        r="45" 
                        className={`meter-fill ${isFake ? 'fake' : 'genuine'}`} 
                        strokeDashoffset={strokeDashoffset} 
                        strokeDasharray="283"
                      />
                    </svg>
                    <div className="meter-text-container">
                      <span className="meter-percentage">{confidence}%</span>
                      <span className="meter-label">Confidence</span>
                    </div>
                  </div>
                </div>

                <div className="explanation-card">
                  <h4 className="explanation-title">Digital Signature Analysis</h4>
                  <p className="explanation-text">
                    {result.explanation}
                  </p>
                </div>

                <div className="progress-bento">
                  <div className="progress-card">
                    <span className="progress-label">Authenticity</span>
                    <div className="progress-track">
                      <div className="progress-fill auth" style={{ width: `${isFake ? 100 - confidence : confidence}%` }}></div>
                    </div>
                  </div>
                  <div className="progress-card">
                    <span className="progress-label">Risk Marker</span>
                    <div className="progress-track">
                      <div className="progress-fill risk" style={{ width: `${isFake ? confidence : 100 - confidence}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="feedback-section">
                  <span className="feedback-label">Evaluate Verdict</span>
                  {!feedbackSent ? (
                    <div className="feedback-actions">
                      <button className="feedback-btn correct" onClick={() => handleFeedback(true)}>
                        <ThumbsUp size={16} /> Correct
                      </button>
                      <button className="feedback-btn wrong" onClick={() => handleFeedback(false)}>
                        <ThumbsDown size={16} /> Wrong
                      </button>
                    </div>
                  ) : (
                    <span style={{ color: 'var(--success-color)', fontWeight: 500, fontSize: '0.875rem' }}>Thanks for your feedback!</span>
                  )}
                </div>
              </div>
            ) : (
              <div className="awaiting-overlay">
                <BarChart2 size={64} className="awaiting-icon" />
                <h3 className="awaiting-title">Awaiting Input</h3>
                <p className="awaiting-desc">Paste a review in the analyzer to generate the veracity report.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Pattern Detection Distribution */}
      {result && result.segments && (
        <section className="heatmap-section">
          <div className="heatmap-header">
            <h2 className="heatmap-title">Pattern Detection Distribution</h2>
            <span className="session-id">SESSION ID: VX-{result.id.substring(0, 4).toUpperCase()}</span>
          </div>
          <div className="heatmap-blocks">
            {result.segments.map((seg, i) => (
              <div 
                key={i} 
                className={`heatmap-block ${seg.is_anomaly ? 'anomaly' : 'normal'}`}
                title={seg.text}
              />
            ))}
          </div>
          <div className="heatmap-footer">
            <span>START OF REVIEW</span>
            {result.segments.some(s => s.is_anomaly) ? <span>SEGMENT (ANOMALY DETECTED)</span> : <span></span>}
            <span>END OF REVIEW</span>
          </div>
        </section>
      )}
    </div>
  );
}
