import React, { useState } from 'react';
import NavigationMenu from './navigationMenu';
import './styles.css';

export interface LoginPage {
  username: string;
  password: string;
  onSubmit: () => void;
}

const LoginPageComponent: React.FC<LoginPage> = ({ username, password, onSubmit }) => {
  const [error, setError] = useState('');

  const validateInput = (username: string, password: string) => {
    const errors: string[] = [];
    if (!username) errors.push('Username cannot be empty.');
    if (!password) errors.push('Password cannot be empty.');
    return errors;
  };

  const displayError = (message: string) => {
    setError(message);
  };

  const handleLogin = (username: string, password: string) => {
    const validationErrors = validateInput(username, password);
    if (validationErrors.length > 0) {
      displayError(validationErrors.join('\n'));
      return;
    }
    // Simulate successful login and redirect to dashboard
    console.log('Redirecting to dashboard...'); // Replace with actual redirect logic
  };

  return (
    <div>
      <h2>Login</h2>
      {error && <div className="error-message">{error}</div>}
      <input type="text" placeholder="Username" value={username} onChange={e => onSubmit(e.target.value, password)} />
      <input type="password" placeholder="Password" value={password} onChange={e => onSubmit(username, e.target.value)} />
      <button onClick={() => handleLogin(username, password)}>Submit</button>
    </div>
  );
};

export const renderHomepage = () => {
  return (
    <div className="responsive-layout">
      <img src="https://www.spacex.com/static/images/logos/spacex-logo.svg" alt="SpaceX Logo" />
      <NavigationMenu />
      <LoginPageComponent username={''} password={''} onSubmit={handleLogin} />
    </div>
  );
};

export default LoginPageComponent;