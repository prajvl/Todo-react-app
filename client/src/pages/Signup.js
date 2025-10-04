import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/signup', { username, password });
      alert('Signup successful');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div 
      className="d-flex justify-content-center align-items-center vh-100 flex-column"
      style={{
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
      }}
    >
      {/* ✅ Welcome Heading */}
      <h1 className="mb-4 text-center" style={{ color: 'white', fontWeight: '700', fontFamily: 'Arial, sans-serif' }}>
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
        <h3 className="text-center mb-4" style={{ color: '#333' }}>Signup</h3>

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
            Signup
          </button>
        </form>

        <p className="mt-3 text-center" style={{ color: '#555' }}>
          Already have an account? <a href="/login" style={{ color: '#764ba2', fontWeight: '500' }}>Login</a>
        </p>
      </div>
    </div>
  );
}
