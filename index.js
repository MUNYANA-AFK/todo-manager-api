const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let tasks = [
  { id: 1, title: 'Set up Express server', completed: false },
  { id: 2, title: 'Test endpoints with REST Client', completed: false }
];
let nextId = 3;

app.get('/tasks', (req, res, next) => {
  try {
    res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
});

app.get('/tasks/:id', (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const task = tasks.find((t) => t.id === id);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
});

app.post('/tasks', (req, res, next) => {
  try {
    const { title, completed = false } = req.body;

    if (!title || typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const newTask = {
      id: nextId++,
      title: title.trim(),
      completed: Boolean(completed)
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
  } catch (err) {
    next(err);
  }
});

app.put('/tasks/:id', (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const index = tasks.findIndex((t) => t.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const { title, completed } = req.body;
    if (!title || typeof title !== 'string' || !title.trim() || typeof completed !== 'boolean') {
      return res.status(400).json({
        error: 'PUT requires both a valid title (string) and completed (boolean)'
      });
    }

    tasks[index] = {
      id,
      title: title.trim(),
      completed
    };

    res.status(200).json(tasks[index]);
  } catch (err) {
    next(err);
  }
});
app.patch('/tasks/:id', (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const task = tasks.find((t) => t.id === id);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const { title, completed } = req.body;
    if (title !== undefined) {
      if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({ error: 'Title must be a non-empty string' });
      }
      task.title = title.trim();
    }
    if (completed !== undefined) {
      task.completed = Boolean(completed);
    }

    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
});

app.delete('/tasks/:id', (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const index = tasks.findIndex((t) => t.id === id);

    if (index === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }

    tasks.splice(index, 1);
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});