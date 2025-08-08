'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getFromLocalStorage } from '../../utils/storage';

export default function PaymentPage() {
  const [assessmentData, setAssessmentData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState('premium');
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

  const handlePayment = (plan) => {
    alert(`Processing ${plan} plan payment...`);
  };

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };

  const handleSkipToResults = () => {
    router.push('/result');
  };

  if (isLoading) {
    return (
      <main className="payment-page">
        <div className="payment-container">
          <div className="loading-spinner">
            <div className="spinner"></div>
          </div>
          <p className="loading-text">Loading payment details...</p>
        </div>
      </main>
    );
  }

  if (!assessmentData) {
    return (
      <main className="payment-page">
        <div className="payment-container">
          <div className="error-card">
            <h2>⚠️ No Assessment Found</h2>
            <p>Please complete the stress assessment first.</p>
            <p>Redirecting to home page...</p>
            <div className="loading-spinner">
              <div className="spinner"></div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="payment-page">
      <div className="payment-container">
        {/* Header */}
        <h1 className="payment-title">Complete Your Assessment</h1>
        <p className="payment-subtitle">Choose your personalized stress management plan</p>
        
        {/* Skip Button Section */}
        <div className="skip-section">
          <button 
            className="skip-button"
            onClick={handleSkipToResults}
          >
            Skip Payment & View Results →
          </button>
          <p className="skip-note">You can always purchase a detailed report later</p>
        </div>

        {/* Pricing Plans */}
        <div className="pricing-section">
          <h2 className="pricing-title">Choose Your Plan</h2>
          <div className="pricing-grid">
            
            {/* Basic Plan */}
            <div 
              className={`pricing-card basic ${selectedPlan === 'basic' ? 'selected' : ''}`}
              onClick={() => handlePlanSelect('basic')}
            >
              <div className="plan-header">
                <div className="plan-icon">📊</div>
                <h3 className="plan-name">Basic Report</h3>
                <div className="price-display">
                  <span className="currency">$</span>
                  <span className="amount">9.99</span>
                </div>
                <div className="plan-description">Essential stress insights</div>
              </div>
              
              <div className="features-container">
                <ul className="features-list">
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>Detailed stress analysis</span>
                  </li>
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>Basic recommendations</span>
                  </li>
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>PDF report</span>
                  </li>
                  <li className="feature-item excluded">
                    <span className="feature-icon">✗</span>
                    <span>Personalized action plan</span>
                  </li>
                  <li className="feature-item excluded">
                    <span className="feature-icon">✗</span>
                    <span>Follow-up support</span>
                  </li>
                </ul>
              </div>
              
              <button 
                className={`plan-select-btn ${selectedPlan === 'basic' ? 'selected' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handlePlanSelect('basic');
                }}
              >
                {selectedPlan === 'basic' ? '✓ Selected' : 'Select Basic'}
              </button>
            </div>

            {/* Premium Plan */}
            <div 
              className={`pricing-card premium ${selectedPlan === 'premium' ? 'selected' : ''}`}
              onClick={() => handlePlanSelect('premium')}
            >
              <div className="plan-badge">Most Popular</div>
              <div className="plan-header">
                <div className="plan-icon">🎯</div>
                <h3 className="plan-name">Premium Report</h3>
                <div className="price-display">
                  <span className="currency">$</span>
                  <span className="amount">19.99</span>
                </div>
                <div className="plan-description">Complete stress management</div>
              </div>
              
              <div className="features-container">
                <ul className="features-list">
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>Comprehensive stress analysis</span>
                  </li>
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>Personalized recommendations</span>
                  </li>
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>Interactive PDF report</span>
                  </li>
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>30-day action plan</span>
                  </li>
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>Email support</span>
                  </li>
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>Progress tracking tools</span>
                  </li>
                </ul>
              </div>
              
              <button 
                className={`plan-select-btn ${selectedPlan === 'premium' ? 'selected' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handlePlanSelect('premium');
                }}
              >
                {selectedPlan === 'premium' ? '✓ Selected' : 'Select Premium'}
              </button>
            </div>

            {/* Deluxe Plan */}
            <div 
              className={`pricing-card deluxe ${selectedPlan === 'deluxe' ? 'selected' : ''}`}
              onClick={() => handlePlanSelect('deluxe')}
            >
              <div className="plan-header">
                <div className="plan-icon">👑</div>
                <h3 className="plan-name">Deluxe Package</h3>
                <div className="price-display">
                  <span className="currency">$</span>
                  <span className="amount">39.99</span>
                </div>
                <div className="plan-description">Premium + personal guidance</div>
              </div>
              
              <div className="features-container">
                <ul className="features-list">
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>Everything in Premium</span>
                  </li>
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>1-on-1 consultation call</span>
                  </li>
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>Custom meditation plan</span>
                  </li>
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>90-day follow-up</span>
                  </li>
                  <li className="feature-item included">
                    <span className="feature-icon">✓</span>
                    <span>Priority support</span>
                  </li>
                </ul>
              </div>
              
              <button 
                className={`plan-select-btn ${selectedPlan === 'deluxe' ? 'selected' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handlePlanSelect('deluxe');
                }}
              >
                {selectedPlan === 'deluxe' ? '✓ Selected' : 'Select Deluxe'}
              </button>
            </div>
          </div>
        </div>

        {/* Payment Action */}
        <div className="payment-actions">
          <button 
            className="payment-btn"
            onClick={() => handlePayment(selectedPlan)}
          >
            <span>Proceed to Payment</span>
            <span className="payment-arrow">→</span>
          </button>
          <p className="payment-security">
            🔒 Secure payment powered by Stripe
          </p>
        </div>
      </div>
    </main>
  );
}
