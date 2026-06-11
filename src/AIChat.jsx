import React, { useState, useRef, useEffect } from 'react';
import { auth, db } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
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
  const [user, setUser] = useState(null);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);
  const navigate = useNavigate();

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        navigate('/login');
      } else {
        setUser(currentUser);
      }
    });
    return unsubscribe;
  }, [navigate]);

  // Load chat history from Firestore
  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'users', user.uid, 'messages'),
      orderBy('createdAt', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(msgs);
    });

    return unsubscribe;
  }, [user]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const saveMessage = async (role, text) => {
    if (!user) return;
    await addDoc(collection(db, 'users', user.uid, 'messages'), {
      role,
      text,
      createdAt: serverTimestamp(),
    });
  };

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;

    setInput('');
    setError('');
    setLoading(true);

    // Save user message to Firestore
    await saveMessage('user', userText);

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
        return;
      }

      const aiText = data.candidates[0].content.parts[0].text;

      // Save AI message to Firestore
      await saveMessage('ai', aiText);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please check your connection and try again.");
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

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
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
          {user && (
            <button className="logout-btn" onClick={handleLogout}>
              Log out
            </button>
          )}
        </div>

        <div className="chat-messages">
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
                <div key={msg.id || i} className={`msg ${msg.role}`}>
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