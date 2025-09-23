import React from 'react';

function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <input 
          type="checkbox" 
          checked={todo.completed} 
          onChange={() => onToggle(todo)} 
          className="form-check-input me-2"
        />
        <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
          <strong>{todo.title}</strong> {todo.description}
        </span>
      </div>
      <div>
        <button className="btn btn-sm btn-warning me-2" onClick={() => onEdit(todo)}>Edit</button>
        <button className="btn btn-sm btn-danger" onClick={() => onDelete(todo._id)}>Delete</button>
      </div>
    </li>
  );
}

export default TodoItem;
