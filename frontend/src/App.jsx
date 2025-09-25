import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import config from './constants.js';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState('landing');

  const manifest = new Manifest(config.APP_ID);

  useEffect(() => {
    // Check if user is logged in using Manifest SDK
    manifest.from('users').me()
      .then(userData => {
        if (userData) {
          setUser(userData);
          setScreen('dashboard');
        }
      })
      .catch(() => {
        setUser(null);
        setScreen('landing');
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogin = async (email, password) => {
    try {
      await manifest.login('users', email, password);
      const loggedInUser = await manifest.from('users').me();
      setUser(loggedInUser);
      setScreen('dashboard');
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  const handleLogout = async () => {
    await manifest.logout();
    setUser(null);
    setScreen('landing');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-xl text-gray-600">Loading FlavorFusion...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      {screen === 'landing' ? (
        <LandingPage onLogin={handleLogin} />
      ) : (
        <DashboardPage user={user} onLogout={handleLogout} manifest={manifest} />
      )}
    </div>
  );
}

export default App;
