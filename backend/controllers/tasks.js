const fs = require('fs');
const path = require('path');

// ruta absoluta al archivo db.json
const dbPath = path.join(__dirname, '..', 'db.json');

function readDB() {
  const data = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(data);
}

function writeDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

exports.getTasks = (req, res) => {
  const db = readDB();
  res.json(db.tasks);
};

exports.addTask = (req, res) => {
  const db = readDB();
  const { title, description, priority } = req.body;

  const newTask = {
    id: Date.now().toString(),
    title,
    description,
    priority,
    completed: false
  };

  db.tasks.push(newTask);
  writeDB(db);

  res.status(201).json(newTask);
};

exports.updateTask = (req, res) => {
  const db = readDB();
  const { id } = req.params;

  const task = db.tasks.find((t) => t.id === id);
  if (!task) return res.status(404).json({ message: 'Task not found' });

  const { completed, priority, title, description } = req.body;

  if (completed !== undefined) task.completed = completed;
  if (priority !== undefined) task.priority = priority;
  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;

  writeDB(db);
  res.json(task);
};

exports.deleteTask = (req, res) => {
  const db = readDB();
  const { id } = req.params;

  db.tasks = db.tasks.filter((t) => t.id !== id);

  writeDB(db);
  res.json({ message: 'Task deleted' });
};

