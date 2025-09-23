import React, { useEffect, useState } from 'react';
import API from './services/api';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => { fetchTodos(); }, []);

  const fetchTodos = async () => {
    const res = await API.get('/todos');
    setTodos(res.data);
  };

  const createTodo = async (data) => {
    const res = await API.post('/todos', data);
    setTodos([res.data, ...todos]);
  };

  const updateTodo = async (id, data) => {
    const res = await API.put(`/todos/${id}`, data);
    setTodos(todos.map(t => t._id === id ? res.data : t));
    setEditing(null);
  };

  const deleteTodo = async (id) => {
    await API.delete(`/todos/${id}`);
    setTodos(todos.filter(t => t._id !== id));
  };

  const toggleTodo = (todo) => {
    updateTodo(todo._id, { ...todo, completed: !todo.completed });
  };

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">Todo App</h1>
      <div className="card p-4 mb-4">
        <TodoForm 
          onCreate={createTodo} 
          onUpdate={updateTodo} 
          editing={editing} 
          onCancel={() => setEditing(null)} 
        />
      </div>
      <div className="card p-4">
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

export default App;
