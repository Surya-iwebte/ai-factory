import React, { useState } from 'react';

const LoginPageComponent: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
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

  const handleLogin = () => {
    const validationErrors = validateInput(username, password);
    if (validationErrors.length > 0) {
      displayError(validationErrors.join('\n'));
      return;
    }
    // Simulate successful login and redirect to dashboard
    window.location.href = '/dashboard';
  };

  return (
    <div>
      <h2>Login</h2>
      {error && <div className="error-message">{error}</div>}
      <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Submit</button>
    </div>
  );
};

export default LoginPageComponent;