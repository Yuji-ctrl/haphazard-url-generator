import { useState } from 'react';

function generateRandomUrl() {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const domain = Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  const path = Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `https://${domain}.com/${path}`;
}

function App() {
  const [url, setUrl] = useState('');

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#f8f9fa',
      }}
    >
      <button
        style={{
          fontSize: 24,
          padding: '12px 48px',
          borderRadius: 24,
          border: '1px solid #dcdcdc',
          background: '#fff',
          boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
          cursor: 'pointer',
        }}
        onClick={() => setUrl(generateRandomUrl())}
      >
        検索
      </button>
      <div style={{ marginTop: 32, fontSize: 18, color: '#333' }}>{url}</div>
    </div>
  );
}

export default App;