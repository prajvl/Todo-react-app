import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username); // ✅ store username
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div 
      className="d-flex justify-content-center align-items-center vh-100 flex-column"
      style={{
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
      }}
    >
      {/* ✅ Welcome Heading outside the card */}
      <h1 
        className="mb-4 text-center"
        style={{ color: 'white', fontWeight: '700', fontFamily: 'Arial, sans-serif' }}
      >
        Welcome to TODO App
      </h1>

      <div 
        className="card p-5 shadow-lg"
        style={{
          width: '400px',
          borderRadius: '15px',
          backgroundColor: 'white',
        }}
      >
        <h3 className="text-center mb-4" style={{ color: '#333' }}>Login</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input 
              type="text"
              className="form-control"
              placeholder="Username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
              style={{ padding: '10px', borderRadius: '10px' }}
            />
          </div>
          <div className="mb-3">
            <input 
              type="password"
              className="form-control"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              style={{ padding: '10px', borderRadius: '10px' }}
            />
          </div>
          <button 
            type="submit"
            className="btn w-100"
            style={{
              backgroundColor: '#764ba2',
              color: 'white',
              padding: '10px',
              borderRadius: '10px',
              fontWeight: '600'
            }}
          >
            Login
          </button>
        </form>

        <p className="mt-3 text-center" style={{ color: '#555' }}>
          Don't have an account? <a href="/signup" style={{ color: '#764ba2', fontWeight: '500' }}>Signup</a>
        </p>
      </div>
    </div>
  );
}
