const Task = require('../models/Task');
const Project = require('../models/Project');
const { isOverdue, parseDueDate } = require('../utils/dateHelpers');

// GET /api/tasks?status=&priority=&project=
async function listTasks(req, res, next) {
  try {
    const filter = { owner: req.user._id };
    ['status', 'priority', 'project'].forEach((key) => {
      if (req.query[key]) filter[key] = req.query[key];
    });
    const tasks = await Task.find(filter).sort({ dueDate: 1, createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
}

// POST /api/tasks
async function createTask(req, res, next) {
  try {
    const { title, description, status, priority, dueDate, project } = req.body;

    if (project) {
      const owned = await Project.exists({ _id: project, owner: req.user._id });
      if (!owned) return res.status(404).json({ message: 'Project not found' });
    }

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate: parseDueDate(dueDate),
      project,
      owner: req.user._id,
    });
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
}

// PUT /api/tasks/:id
async function updateTask(req, res, next) {
  try {
    const updates = { ...req.body };
    if ('dueDate' in updates) updates.dueDate = parseDueDate(updates.dueDate);
    delete updates.owner; // ownership cannot be changed

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      updates,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/tasks/:id
async function deleteTask(req, res, next) {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
}

// GET /api/tasks/stats
async function taskStats(req, res, next) {
  try {
    const tasks = await Task.find({ owner: req.user._id });
    const stats = { total: tasks.length, todo: 0, 'in-progress': 0, done: 0, overdue: 0 };
    tasks.forEach((task) => {
      stats[task.status] += 1;
      if (isOverdue(task)) stats.overdue += 1;
    });
    res.json(stats);
  } catch (err) {
    next(err);
  }
}

module.exports = { listTasks, createTask, updateTask, deleteTask, taskStats };
