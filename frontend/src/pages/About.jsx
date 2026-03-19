import React from 'react';

export default function About() {
  return (
    <div className="container">
      <div className="analyzer-container" style={{ marginTop: '2rem' }}>
        <h1 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>About VeriText AI</h1>
        
        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>The Problem</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Fake reviews cost businesses and consumers millions of dollars annually. Fraudulent accounts are mass-creating 
            perfect 5-star reviews to boost product ratings, or 1-star reviews to damage competitors. 
            VeriText AI uses cutting edge Natural Language Processing to read between the lines and accurately classify 
            authentic human sentiment versus structured spam.
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ marginBottom: '1rem' }}>How it Works</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            Our model analyzes key linguistic components of each review document. By investigating term frequency,
            overconfidence markers, text length distributions, and semantic embeddings, our classifier provides a
            probability score for the authenticity of the text in milliseconds.
          </p>
        </section>

        <section>
          <h2 style={{ marginBottom: '1rem' }}>Open Source</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            This project features a decoupled FastAPI Python Backend and a React JS Frontend. 
            This architecture naturally permits easy scaling and is built for 
            immediate ML lifecycle integration.
          </p>
        </section>
      </div>
    </div>
  );
}
