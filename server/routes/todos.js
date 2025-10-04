const express = require('express');
const Todo = require('../models/Todo');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all todos for logged in user
router.get('/', auth, async (req, res) => {
    const todos = await Todo.find({ user: req.user });
    res.json(todos);
});

// Add a new todo
router.post('/', auth, async (req, res) => {
    const { title, description } = req.body; // ✅ include description
    const todo = new Todo({ title, description, user: req.user });
    await todo.save();
    res.json(todo);
});

// Update todo
router.put('/:id', auth, async (req, res) => {
    const { title, description, completed } = req.body; // ✅ include description
    const todo = await Todo.findOneAndUpdate(
        { _id: req.params.id, user: req.user },
        { title, description, completed },
        { new: true }
    );
    res.json(todo);
});

// Delete todo
router.delete('/:id', auth, async (req, res) => {
    await Todo.findOneAndDelete({ _id: req.params.id, user: req.user });
    res.json({ message: 'Todo deleted' });
});

module.exports = router;
