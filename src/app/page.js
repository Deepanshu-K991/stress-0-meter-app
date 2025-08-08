import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="home-page">
      <div className="home-container">
        {/* Hero Section */}
        <div className="hero-section">
          <h1 className="hero-title">
            Welcome to Stressometer
          </h1>
          <p className="hero-subtitle">
            Take our comprehensive stress assessment to understand your current stress levels
            and get personalized recommendations.
          </p>
          
          {/* Features */}
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <span>Comprehensive Analysis</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🎯</span>
              <span>Personalized Results</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">⚡</span>
              <span>Instant Feedback</span>
            </div>
          </div>
          
          <Link href="/stressometer" className="cta-button">
            Start Assessment
            <span className="cta-arrow">→</span>
          </Link>
        </div>

        {/* Info Cards Section */}
        <div className="info-section">
          <div className="info-grid">
            <div className="info-card">
              <h3>Quick & Easy</h3>
              <p>Complete assessment in just 5-10 minutes with our scientifically designed questions.</p>
            </div>
            <div className="info-card">
              <h3>Evidence-Based</h3>
              <p>Our assessment is based on validated psychological stress measurement tools.</p>
            </div>
            <div className="info-card">
              <h3>Private & Secure</h3>
              <p>Your responses are confidential and securely stored with encryption.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
