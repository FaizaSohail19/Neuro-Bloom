import React from 'react';

const ComingSoon = ({ title = 'Coming Soon', description = 'This feature is being built. Check back soon!' }) => {
  return (
    <div style={{
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '120px 20px 80px',
    }}>
      <div style={{
        textAlign: 'center',
        maxWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '14px',
      }}>
        <span style={{ fontSize: '3rem' }}>🌱</span>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.8rem',
          fontWeight: 600,
          color: 'var(--cream)',
          margin: 0,
        }}>{title}</h2>
        <p style={{
          fontSize: '0.9rem',
          lineHeight: 1.7,
          color: 'rgba(253,250,245,0.5)',
          margin: 0,
        }}>{description}</p>
      </div>
    </div>
  );
};

export default ComingSoon;
