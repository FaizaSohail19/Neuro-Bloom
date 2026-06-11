import React, { useState } from 'react';
import './MoodDetector.css';

const moodResponses = {
  happy:   { emoji: '😊', message: 'That warmth is real — hold onto it. Consider sharing it with someone around you today.' },
  sad:     { emoji: '😢', message: "It's okay to feel sad. Give yourself permission to sit with it. Talking to someone, or even a short walk, can help lighten the weight." },
  anxious: { emoji: '😰', message: 'Anxiety is your nervous system asking for safety. Try a slow breath in for 4 counts, hold for 4, out for 6. You are okay.' },
  angry:   { emoji: '😤', message: 'Anger signals something important to you has been crossed. A brief pause — even 2 minutes alone — can help you respond rather than react.' },
  tired:   { emoji: '😴', message: 'Rest is productive. If you can, step away from screens for a few minutes, drink some water, and be gentle with yourself today.' },
  excited: { emoji: '🤩', message: "That energy is a gift. Channel it intentionally — it's a great time to start something you've been putting off." },
  stressed:{ emoji: '😓', message: 'Stress often means your plate is full. Try writing down everything on your mind — externalising it can make it feel more manageable.' },
  grateful:{ emoji: '🙏', message: "Gratitude is one of the most powerful anchors for wellbeing. That feeling is worth sitting with for a moment." },
  lonely:  { emoji: '🫂', message: "Loneliness is hard, and it's more common than people admit. Consider reaching out to one person today, even just a short message." },
  calm:    { emoji: '🌿', message: "Calm is a wonderful place to be. Use this headspace to reflect, plan, or simply enjoy the stillness." },
};

const MoodDetector = () => {
  const [mood, setMood] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [detectedMood, setDetectedMood] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const key = mood.toLowerCase().trim();
    const match = Object.keys(moodResponses).find(k => key.includes(k));
    if (match) {
      setFeedback(moodResponses[match]);
      setDetectedMood(match);
    } else {
      setFeedback({ emoji: '🤔', message: `You're feeling "${mood}". Whatever it is, it's valid. Take a moment to notice where you feel it in your body, and be kind to yourself.` });
      setDetectedMood(mood);
    }
  };

  return (
    <div className="mood-wrapper">
      <div className="mood-card">
        <span className="quiz-eyebrow">Check in</span>
        <h2>Mood Detector</h2>
        <p className="mood-sub">
          Type how you're feeling in your own words — one word or a sentence, whatever feels right.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mood-input-row">
            <input
              type="text"
              placeholder="e.g. anxious, calm, tired…"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary">Detect</button>
          </div>
          <p className="mood-hint">Try: happy, sad, anxious, tired, stressed, grateful, lonely…</p>
        </form>

        {feedback && (
          <div className="mood-feedback">
            <span className="mood-emoji">{feedback.emoji}</span>
            <span className="mood-tag">{detectedMood}</span>
            <p>{feedback.message}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MoodDetector;
