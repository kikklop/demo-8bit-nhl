import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      setIsLoading(true);
      // Simulate login delay
      setTimeout(() => {
        onLogin(username);
        setIsLoading(false);
      }, 1000);
    }
  };

  return (
    <div className="login-screen scanlines">
      <div className="login-container">
        <div className="container-8bit">
          <h1 className="text-title glow">NHL BETTING</h1>
          <h2 className="text-subtitle">ARCADE</h2>
          
          <form onSubmit={handleSubmit}>
            <div>
              <input
                type="text"
                placeholder="USERNAME"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input-8bit"
                disabled={isLoading}
              />
            </div>
            
            <div>
              <input
                type="password"
                placeholder="PASSWORD"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-8bit"
                disabled={isLoading}
              />
            </div>
            
            <button 
              type="submit" 
              className="btn-8bit btn-primary"
              disabled={isLoading || !username.trim() || !password.trim()}
              style={{ width: '100%', marginTop: '16px' }}
            >
              {isLoading ? 'LOADING...' : 'START GAME'}
            </button>
          </form>
          
          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <p className="text-small">
              INSERT COIN TO CONTINUE <span className="blink">█</span>
            </p>
          </div>
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <p className="text-small" style={{ color: '#666' }}>
            © 2024 NHL BETTING ARCADE v1.0
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
