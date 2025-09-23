import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ todos, onToggle, onEdit, onDelete }) {
  if (!todos.length) return <p className="text-center">No todos yet</p>;
  return (
    <ul className="list-group">
      {todos.map(todo => (
        <TodoItem 
          key={todo._id} 
          todo={todo} 
          onToggle={onToggle} 
          onEdit={onEdit} 
          onDelete={onDelete} 
        />
      ))}
    </ul>
  );
}

export default TodoList;
