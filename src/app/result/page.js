'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getFromLocalStorage } from '../../utils/storage';

export default function ResultPage() {
  const [assessmentData, setAssessmentData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const data = getFromLocalStorage('stressAssessment');
    setAssessmentData(data);
    setIsLoading(false);

    if (!data) {
      setTimeout(() => {
        router.push('/');
      }, 3000);
    }
  }, [router]);

  const getStressLevelInfo = (level) => {
    switch (level?.toLowerCase()) {
      case 'low':
        return {
          color: '#10b981',
          icon: '😌',
          description: 'Your stress levels are well-managed. Keep up the good work!'
        };
      case 'moderate':
        return {
          color: '#f59e0b',
          icon: '😐',
          description: 'Some areas of stress detected. Consider implementing stress management techniques.'
        };
      case 'high':
        return {
          color: '#ef4444',
          icon: '😰',
          description: 'Elevated stress levels detected. Professional guidance may be beneficial.'
        };
      case 'severe':
        return {
          color: '#dc2626',
          icon: '😵',
          description: 'High stress levels require immediate attention and professional support.'
        };
      default:
        return {
          color: '#6b7280',
          icon: '❓',
          description: 'Assessment results are being analyzed.'
        };
    }
  };

  if (isLoading) {
    return (
      <main className="result-page">
        <div className="result-container">
          <div className="loading-spinner">
            <div className="spinner"></div>
          </div>
          <p>Analyzing your results...</p>
        </div>
      </main>
    );
  }

  if (!assessmentData) {
    return (
      <main className="result-page">
        <div className="result-container">
          <div className="error-card">
            <h2>⚠️ No Results Found</h2>
            <p>Please complete the stress assessment first.</p>
            <p>Redirecting to home page...</p>
          </div>
        </div>
      </main>
    );
  }

  const stressInfo = getStressLevelInfo(assessmentData.stressLevel);

  return (
    <main className="result-page">
      <div className="result-container">
        <h1 className="result-title">Your Stress Assessment Results</h1>
        
        {/* Main Results Card */}
        <div className="result-main-card">
          <div className="stress-level-display">
            <div className="stress-icon">{stressInfo.icon}</div>
            <div className="stress-details">
              <h2 className="stress-level" style={{ color: stressInfo.color }}>
                {assessmentData.stressLevel} Stress Level
              </h2>
              <div className="stress-score">
                Score: {assessmentData.stressScore}/100
              </div>
            </div>
          </div>
          <p className="stress-description">{stressInfo.description}</p>
          
          {/* Progress Circle */}
          <div className="progress-circle">
            <svg viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(75, 85, 99, 0.3)"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke={stressInfo.color}
                strokeWidth="8"
                strokeDasharray={`${assessmentData.stressScore * 2.83} 283`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="circle-text">
              <span className="score-number">{assessmentData.stressScore}</span>
              <span className="score-label">/ 100</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="result-actions">
          <button 
            className="action-btn primary"
            onClick={() => router.push('/payment')}
          >
            Get Detailed Report
          </button>
          <button 
            className="action-btn secondary"
            onClick={() => router.push('/')}
          >
            Take Assessment Again
          </button>
        </div>
      </div>
    </main>
  );
}
