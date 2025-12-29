import { useState } from 'react';
import { Brain, Target, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import LearningPage from './pages/LearningPage';
import './App.css';

function App() {
  const [started, setStarted] = useState(false);

  if (started) {
    return <LearningPage />;
  }

  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-background-glow"></div>

        <div className="hero-content">
          <div className="hero-badge fade-in">
            <Zap size={16} />
            <span>AI-Powered Adaptive Learning</span>
          </div>

          <h1 className="hero-title scale-in">
            Learn Smarter with
            <br />
            <span className="gradient-text-hero">Emotion Intelligence</span>
          </h1>

          <p className="hero-description fade-in">
            Experience personalized education that adapts to your emotions in real-time.
            Our AI tutor detects confusion, engagement, and frustration to deliver
            the perfect learning experience just for you.
          </p>

          <button
            className="btn-hero btn-primary"
            onClick={() => setStarted(true)}
          >
            Start Learning
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <div className="features-section">
        <h2 className="features-title">Why Choose Our Platform?</h2>

        <div className="features-grid">
          <div className="feature-card glass-card fade-in">
            <div className="feature-icon">
              <Brain size={40} />
            </div>
            <h3>Emotion Detection</h3>
            <p>
              Advanced facial recognition analyzes your emotions in real-time,
              detecting confusion, boredom, engagement, and happiness.
            </p>
          </div>

          <div className="feature-card glass-card fade-in">
            <div className="feature-icon">
              <Target size={40} />
            </div>
            <h3>Adaptive Content</h3>
            <p>
              Lessons automatically adjust their pace and difficulty based on
              your emotional state and learning progress.
            </p>
          </div>

          <div className="feature-card glass-card fade-in">
            <div className="feature-icon">
              <TrendingUp size={40} />
            </div>
            <h3>Progress Tracking</h3>
            <p>
              Comprehensive dashboards with gamification elements keep you
              motivated and show your learning journey.
            </p>
          </div>
        </div>
      </div>

      <div className="tech-stack-section">
        <h2 className="tech-title">Built with Cutting-Edge Technology</h2>
        <div className="tech-grid">
          <div className="tech-item">
            <div className="tech-name">React.js</div>
            <div className="tech-desc">Interactive UI</div>
          </div>
          <div className="tech-item">
            <div className="tech-name">Face-API.js</div>
            <div className="tech-desc">Emotion Detection</div>
          </div>
          <div className="tech-item">
            <div className="tech-name">Node.js</div>
            <div className="tech-desc">Backend Server</div>
          </div>
          <div className="tech-item">
            <div className="tech-name">Deep Learning</div>
            <div className="tech-desc">CNN Models</div>
          </div>
        </div>
      </div>

      <footer className="landing-footer">
        <p>© 2025 Emotion-Aware Virtual Tutor • Powered by AI & Deep Learning</p>
      </footer>
    </div>
  );
}

export default App;
