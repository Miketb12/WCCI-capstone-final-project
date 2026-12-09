import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom'

const SignupPage = () => {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async () => {
    setError('');
    try {
      // Perform client-side validation
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }

      // Make a POST request to your backend API to create a new user account
      const response = await api.post(
        '/register',
        { userName, password, email },
        { validateStatus: () => true }
      );

      if (response.status >= 200 && response.status < 300) {
        // The login page shows this message above its form
        navigate('/login', { state: { message: 'Registration successful, please log in.' } })
      } else {
        setError('Registration failed. Please try again.')
      }
    } catch (error) {
      console.error('An error occurred during registration', error);
      setError('Could not reach the server. Please try again.')
    }
  };

  const handleCancel = () => {
    // You can define the behavior for canceling here, e.g., redirect to a different page.
    navigate('/'); // Change the path as needed.
  };

  return (
    <div>
      <br></br>
      <br></br>
      <form className='login-form'>
      <h1>Sign Up</h1>
      {error && (
        <p className="form-message error" role="alert">
          {error}
        </p>
      )}
      <p>Username</p>
        <input
          type="userName"
          placeholder="Username"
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
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <p>Email</p>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="button" onClick={handleSignup}>
          Sign Up
        </button>
        <button type="button" onClick={handleCancel}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default SignupPage;
