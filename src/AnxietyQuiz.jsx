import React, { useState } from 'react';
import './AnxietyQuiz.css';

const questions = [
  "How often do you feel nervous or anxious?",
  "Do you find it hard to relax?",
  "Do you worry excessively about different aspects of your life?",
  "How often do you feel restless or on edge?",
  "Do you have trouble sleeping due to worry?",
];

const scoreMap = { Never: 0, Sometimes: 1, Often: 2, Always: 3 };

const levels = [
  { max: 3,  label: 'Minimal anxiety',  color: '#7A9E7E', message: 'Your anxiety levels appear to be low. Keep nurturing your mental wellness with healthy habits and regular self-check-ins.' },
  { max: 7,  label: 'Mild anxiety',     color: '#A8C5AB', message: "You're experiencing some anxiety. Simple practices like deep breathing, journaling, or short walks can make a meaningful difference." },
  { max: 11, label: 'Moderate anxiety', color: '#C4714A', message: 'Your score suggests moderate anxiety. Consider speaking with a mental health professional — support is a sign of strength, not weakness.' },
  { max: 15, label: 'High anxiety',     color: '#8F4E30', message: 'Your responses indicate significant anxiety. We encourage you to reach out to a licensed therapist or counsellor who can provide personalised support.' },
];

const badgeClass = { Never: 'badge-never', Sometimes: 'badge-sometimes', Often: 'badge-often', Always: 'badge-always' };

const AnxietyQuiz = () => {
  const [answers, setAnswers] = useState(Array(questions.length).fill(''));
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (i, val) => {
    const next = [...answers];
    next[i] = val;
    setAnswers(next);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleRetake = () => {
    setAnswers(Array(questions.length).fill(''));
    setSubmitted(false);
  };

  const totalScore = answers.reduce((sum, a) => sum + (scoreMap[a] ?? 0), 0);
  const level = levels.find(l => totalScore <= l.max) || levels[levels.length - 1];
  const filled = answers.filter(Boolean).length;
  const progress = submitted ? 100 : Math.round((filled / questions.length) * 100);

  return (
    <div className="quiz-wrapper">
      <div className="quiz-card">
        <div className="quiz-header">
          <p className="quiz-eyebrow">Self-assessment</p>
          <h2>Anxiety Quiz</h2>
          <p>Answer honestly — there are no right or wrong responses.</p>
        </div>

        <div className="quiz-progress">
          <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
        </div>

        {submitted ? (
          <div className="quiz-results fade-up">
            <div className="score-ring" style={{ borderColor: level.color, color: level.color }}>
              <span className="score-num">{totalScore}</span>
              <span className="score-label">/ 15</span>
            </div>
            <p className="score-level">{level.label}</p>
            <p className="score-message">{level.message}</p>

            <div className="quiz-answer-list">
              {questions.map((q, i) => (
                <div key={i} className="quiz-answer-item">
                  <span>{q}</span>
                  <span className={`answer-badge ${badgeClass[answers[i]]}`}>{answers[i]}</span>
                </div>
              ))}
            </div>

            <button className="btn-retake" onClick={handleRetake}>
              Retake quiz
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {questions.map((q, i) => (
              <div key={i} className="quiz-question">
                <label htmlFor={`q${i}`}>{i + 1}. {q}</label>
                <select
                  id={`q${i}`}
                  value={answers[i]}
                  onChange={(e) => handleChange(i, e.target.value)}
                  required
                >
                  <option value="">Select a response</option>
                  <option value="Never">Never</option>
                  <option value="Sometimes">Sometimes</option>
                  <option value="Often">Often</option>
                  <option value="Always">Always</option>
                </select>
              </div>
            ))}
            <button type="submit" className="btn-primary">See my results</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AnxietyQuiz;
