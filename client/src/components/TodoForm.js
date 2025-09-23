import React, { useState, useEffect } from 'react';

function TodoForm({ onCreate, onUpdate, editing, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (editing) {
      setTitle(editing.title || '');
      setDescription(editing.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const data = { title, description };
    editing ? onUpdate(editing._id, data) : onCreate(data);
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex flex-column gap-2">
      <input 
        type="text"
        value={title} 
        onChange={e => setTitle(e.target.value)} 
        placeholder="Title" 
        className="form-control" 
        required 
      />
      <input 
        type="text"
        value={description} 
        onChange={e => setDescription(e.target.value)} 
        placeholder="Description" 
        className="form-control"
      />
      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {editing ? 'Update' : 'Add'}
        </button>
        {editing && <button type="button" onClick={onCancel} className="btn btn-secondary">Cancel</button>}
      </div>
    </form>
  );
}

export default TodoForm;
