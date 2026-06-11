import React, { useState, useRef, useEffect } from 'react';
import './AIChat.css';

const SUGGESTIONS = [
  "I've been feeling anxious lately",
  "I'm having trouble sleeping",
  "I need help with stress",
  "I feel overwhelmed",
];

const AIChat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);
  const chatRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;

    setInput('');
    setError('');
    const newMessages = [...messages, { role: 'user', text: userText }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText, history: messages })
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 429) {
          setError("Rate limit reached. Please try again in a few seconds.");
        } else {
          setError("Something went wrong. Please try again.");
        }
        setMessages(prev => prev.slice(0, -1));
        return;
      }

      const aiText = data.candidates[0].content.parts[0].text;
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please check your connection and try again.");
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleInput = (e) => {
    setInput(e.target.value);
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = Math.min(ta.scrollHeight, 120) + 'px';
    }
  };

  return (
    <div className="chat-wrapper">
      <div className="chat-container">

        <div className="chat-header">
          <div className="chat-avatar">🌱</div>
          <div className="chat-header-info">
            <h3>Bloom</h3>
            <p>AI Psychology Companion</p>
          </div>
          <div className="chat-status" />
        </div>

        <div className="chat-messages" ref={chatRef}>
          {messages.length === 0 && !loading ? (
            <div className="chat-empty">
              <span className="empty-icon">🌿</span>
              <p>This is a safe space to talk. What's on your mind today?</p>
              <div className="chat-suggestions">
                {SUGGESTIONS.map(s => (
                  <button
                    key={s}
                    className="chat-suggestion"
                    onClick={() => sendMessage(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg, i) => (
                <div key={i} className={`msg ${msg.role}`}>
                  <div className="msg-avatar">
                    {msg.role === 'ai' ? '🌱' : '🙂'}
                  </div>
                  <div className="msg-bubble">{msg.text}</div>
                </div>
              ))}
              {loading && (
                <div className="msg ai">
                  <div className="msg-avatar">🌱</div>
                  <div className="msg-bubble">
                    <div className="typing-indicator">
                      <span /><span /><span />
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          {error && (
            <p style={{ textAlign: 'center', fontSize: '0.82rem', color: 'var(--terra-light)', margin: '0 auto' }}>
              {error}
            </p>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="chat-input-area">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Share what's on your mind… (Enter to send)"
            rows={1}
            disabled={loading}
          />
          <button
            className="chat-send-btn"
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            aria-label="Send message"
          >
            ➤
          </button>
        </div>

      </div>
    </div>
  );
};

export default AIChat;