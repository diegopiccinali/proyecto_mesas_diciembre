const express = require('express');
const router = express.Router();
const tasksController = require('../controllers/tasks.js');

router.get('/', tasksController.getTasks);
router.post('/', tasksController.addTask);
router.patch('/:id', tasksController.updateTask);
router.delete('/:id', tasksController.deleteTask);

module.exports = router;

