import React, { useState, useEffect } from 'react';
import authService from '../services/authService';

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authService.getProtectedData(token)
        .then(response => {
          setUser(response.data.logged_in_as);
        })
        .catch(error => {
          console.error('Failed to fetch user data:', error);
          localStorage.removeItem('token');
        });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Welcome to Dashboard</h1>
      {user && <p>Logged in as: {user}</p>}
      <button onClick={handleLogout} style={{ 
        padding: '10px 20px', 
        backgroundColor: '#dc3545', 
        color: 'white', 
        border: 'none', 
        borderRadius: '5px',
        cursor: 'pointer'
      }}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;