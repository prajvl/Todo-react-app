import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import API from './services/api';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProtectedRoute from './components/ProtectedRoute';

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [editing, setEditing] = useState(null);
  const [username, setUsername] = useState('');

  useEffect(() => {
    fetchTodos();

    // get username from localStorage
    const savedUsername = localStorage.getItem('username');
    if (savedUsername) setUsername(savedUsername);
  }, []);

  const fetchTodos = async () => {
    const res = await API.get('/todos', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    setTodos(res.data);
  };

  const createTodo = async (data) => {
    const res = await API.post('/todos', data, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    setTodos([res.data, ...todos]);
  };

  const updateTodo = async (id, data) => {
    const res = await API.put(`/todos/${id}`, data, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    setTodos(todos.map((t) => (t._id === id ? res.data : t)));
    setEditing(null);
  };

  const deleteTodo = async (id) => {
    await API.delete(`/todos/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    setTodos(todos.filter((t) => t._id !== id));
  };

  const toggleTodo = (todo) => {
    updateTodo(todo._id, { ...todo, completed: !todo.completed });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    window.location.href = '/login';
  };

  return (
    <div
      className="min-vh-100 d-flex flex-column align-items-center py-5"
      style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)' }}
    >
      {/* Header */}
      <div
        className="d-flex justify-content-between align-items-center w-100 mb-4 p-3 bg-white rounded shadow-lg"
        style={{ maxWidth: '800px' }}
      >
        <h1 className="mb-0" style={{ color: '#764ba2', fontWeight: '700' }}>
          Todo App
        </h1>
        <div>
          <span className="me-3 fw-semibold" style={{ fontSize: '1rem', color: '#333' }}>
            Hello, {username}
          </span>
          <button className="btn btn-danger btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Todo Form Card */}
      <div
        className="card p-4 mb-4 shadow-lg"
        style={{ width: '100%', maxWidth: '800px', borderRadius: '15px', backgroundColor: 'white' }}
      >
        <TodoForm
          onCreate={createTodo}
          onUpdate={updateTodo}
          editing={editing}
          onCancel={() => setEditing(null)}
        />
      </div>

      {/* Todo List Card */}
      <div
        className="card p-4 shadow-lg"
        style={{ width: '100%', maxWidth: '800px', borderRadius: '15px', backgroundColor: 'white' }}
      >
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onEdit={setEditing}
          onDelete={deleteTodo}
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <TodoApp />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
