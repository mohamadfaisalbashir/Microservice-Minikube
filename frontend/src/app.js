import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import ForgotPassword from './components/ForgotPassword';
import Dashboard from './components/Dashboard';

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
      setCurrentView('dashboard');
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setCurrentView('login');
  };

  const renderView = () => {
    switch (currentView) {
      case 'login':
        return <Login onLogin={handleLogin} />;
      case 'signup':
        return <Signup onSignup={() => setCurrentView('login')} />;
      case 'forgot-password':
        return <ForgotPassword onBack={() => setCurrentView('login')} />;
      case 'dashboard':
        return <Dashboard onLogout={handleLogout} />;
      default:
        return <Login onLogin={handleLogin} />;
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Microservices Auth App</h1>
        {!isAuthenticated && (
          <nav style={{ marginTop: '20px' }}>
            <button 
              onClick={() => setCurrentView('login')}
              style={{
                margin: '0 10px',
                padding: '8px 16px',
                backgroundColor: currentView === 'login' ? '#007bff' : '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Login
            </button>
            <button 
              onClick={() => setCurrentView('signup')}
              style={{
                margin: '0 10px',
                padding: '8px 16px',
                backgroundColor: currentView === 'signup' ? '#28a745' : '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Sign Up
            </button>
            <button 
              onClick={() => setCurrentView('forgot-password')}
              style={{
                margin: '0 10px',
                padding: '8px 16px',
                backgroundColor: currentView === 'forgot-password' ? '#17a2b8' : '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Forgot Password
            </button>
          </nav>
        )}
      </header>
      <main>
        {renderView()}
      </main>
    </div>
  );
}

export default App;