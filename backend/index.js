const express = require('express');
const cors = require('cors');
const tasksRouter = require('./routes/tasks.js');

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use('/tasks', tasksRouter);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en puerto ${PORT}`);
});

