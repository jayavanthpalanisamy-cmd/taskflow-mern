const express = require('express');
const {
  listTasks,
  createTask,
  updateTask,
  deleteTask,
  taskStats,
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { validateTask } = require('../middleware/validate');

const router = express.Router();

router.use(protect);

// /stats must be declared before /:id routes
router.get('/stats', taskStats);

router.route('/').get(listTasks).post(validateTask, createTask);
router.route('/:id').put(validateTask, updateTask).delete(deleteTask);

module.exports = router;
