
import api from '../api';
import { useState } from 'react';
import './LoginPage.module.css';
import { useLocation, useNavigate } from 'react-router-dom'


const Login = () => {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  // A success message can be passed in from another page, e.g. after signing up
  const [message, setMessage] = useState(
    location.state?.message ? { type: 'success', text: location.state.message } : null
  );

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage(null);
    // Make an API request to your Spring Boot backend here
    try {
      const response = await api.post(
        '/login',
        { userName, password },
        { validateStatus: () => true }
      );

      if (response.status >= 200 && response.status < 300) {
        const data = response.data;
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('userId', data.id);
        localStorage.setItem('userName', data.userName);

        navigate('/user-detail')
        window.location.reload();

      } else if (response.status === 429) {
        setMessage({ type: 'error', text: 'Too many failed attempts. Please wait 15 minutes and try again.' })
      } else {
        setMessage({ type: 'error', text: 'Username or password is incorrect.' })
      }
    } catch (error) {
      console.error('Error: login failed', error);
      setMessage({ type: 'error', text: 'Could not reach the server. Please try again.' })
    }
  };
  

  const handleCreateAccount = async () => {
    navigate("/register");
  }

  return (
    <div className="login-form">
      <h2>Login</h2>
      {message && (
        <p className={`form-message ${message.type}`} role={message.type === 'error' ? 'alert' : 'status'}>
          {message.text}
        </p>
      )}
      <form onSubmit={handleLogin}>
      <p>Username</p>
        <input
          type="userName"
          placeholder="UserName"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
        <p>Password</p>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      
      <button type = "Submit" onClick={handleLogin}>Login</button>
      <button type='button' onClick={handleCreateAccount}>Create Account</button>
      </form>
    </div>
  );
}

export default Login;



