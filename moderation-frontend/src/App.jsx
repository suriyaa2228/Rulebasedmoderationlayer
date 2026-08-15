import React, { useState } from 'react';
import './App.css';
import { Button } from './components/Button';
import { TextArea } from './components/TextArea';
import { Card } from './components/Card';
import { Badge } from './components/Badge';

function App() {
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleModerate = async () => {
    if (!text.trim()) return;
    
    setIsSubmitting(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://localhost:3000/api/v1/moderate/text', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer mock-valid-token'
        },
        body: JSON.stringify({ text })
      });

      const data = await response.json();
      
      // The moderation service returns 403 on BLOCK, but we want to show it in the UI, not throw an error.
      // So we parse the response regardless of status.
      setResult(data);

    } catch (err) {
      setError('Failed to connect to the moderation service. Ensure it is running on port 3000.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getDecision = () => {
    if (!result) return null;
    if (result.success === false && result.error?.code === 'CONTENT_BLOCKED') {
      return 'BLOCK';
    }
    return result.decision || 'ALLOW';
  };

  const decision = getDecision();

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="text-gradient">Moderation Layer</h1>
        <p>Test Playground for Deterministic Content Moderation</p>
      </header>

      <main className="dashboard">
        {/* Left Panel: Input */}
        <Card className="input-panel">
          <h2 className="panel-header">Input</h2>
          <TextArea 
            label="Content to Moderate" 
            placeholder="Type your text here to test PII, CII, Secrets, or Prompt Injection..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <Button onClick={handleModerate} isLoading={isSubmitting} disabled={!text.trim()}>
              Analyze Content
            </Button>
          </div>
        </Card>

        {/* Right Panel: Results */}
        <Card className="result-panel">
          <h2 className="panel-header">
            Results
            {decision && (
              <Badge variant={decision}>{decision}</Badge>
            )}
          </h2>

          {error && <div className="error-banner">{error}</div>}

          {!result && !error && !isSubmitting && (
            <div className="result-placeholder">
              Enter text and click Analyze to see results here.
            </div>
          )}

          {result && (
            <div className="result-content fade-in">
              {decision === 'BLOCK' ? (
                <div className="result-field">
                  <label>Blocked Reason</label>
                  <div className="result-value" style={{ color: 'var(--status-block)' }}>
                    {result.error?.message || 'Content violated moderation policy.'}
                  </div>
                </div>
              ) : (
                <div className="result-field">
                  <label>Sanitized Content</label>
                  <div className="result-value">
                    {result.content}
                  </div>
                </div>
              )}

              {result.findings && result.findings.length > 0 && (
                <div className="result-field" style={{ marginTop: '1rem' }}>
                  <label>Findings ({result.findings.length})</label>
                  <div className="findings-list">
                    {result.findings.map((finding, idx) => (
                      <div key={idx} className="finding-item">
                        <div className="finding-header">
                          <strong>{finding.detector} Detector</strong>
                          <Badge variant={finding.action}>{finding.action}</Badge>
                        </div>
                        <div className="finding-meta">
                          <span>Rule ID: {finding.ruleId}</span>
                          <span>&bull;</span>
                          <span>Category: {finding.category}</span>
                          <span>&bull;</span>
                          <span>Severity: {finding.severity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {result.findings && result.findings.length === 0 && decision !== 'BLOCK' && (
                <div style={{ color: 'var(--text-secondary)', fontStyle: 'italic', marginTop: '1rem' }}>
                  No policy violations detected.
                </div>
              )}
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}

export default App;
