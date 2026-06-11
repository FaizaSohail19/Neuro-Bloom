import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const tools = [
  {
    icon: '🧠',
    title: 'Anxiety Quiz',
    desc: 'A short five-question self-assessment that measures your anxiety levels and gives you a scored result.',
    href: '/anxiety-quiz',
    cta: 'Take the quiz →',
  },
  {
    icon: '🌿',
    title: 'Mood Detector',
    desc: 'Describe how you feel in your own words and get an empathetic, instant response tailored to your mood.',
    href: '/mood-detector',
    cta: 'Check your mood →',
  },
  {
    icon: '💬',
    title: 'AI Chat',
    desc: 'Talk to an AI psychology companion anytime — explore your thoughts, work through stress, or just reflect.',
    href: '/chat',
    cta: 'Start a conversation →',
  },
];

const Home = () => {
  return (
    <main className="home">
      <section className="hero fade-up">
        <p className="hero-eyebrow">AI-Powered Mental Wellness</p>
        <h1>
          Understand your mind,<br />
          one <em>moment</em> at a time.
        </h1>
        <p className="hero-sub">
          Neuro Bloom gives you gentle, science-informed tools to check in with
          yourself — whenever you need it, at your own pace.
        </p>
        <div className="hero-actions">
          <a href="#tools" className="btn-primary" style={{ textDecoration: 'none' }}>
            Explore tools
          </a>
          <Link to="/signup" className="btn-ghost">
            Create account
          </Link>
        </div>
      </section>

      <section className="tools-section" id="tools">
        <div className="home-divider" />
        <h2>What would you like to explore?</h2>
        <div className="tools-grid">
          {tools.map((tool) => (
            <Link to={tool.href} key={tool.title} className="tool-card fade-up">
              <span className="tool-icon">{tool.icon}</span>
              <h3>{tool.title}</h3>
              <p>{tool.desc}</p>
              <span className="tool-card-cta">{tool.cta}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;
