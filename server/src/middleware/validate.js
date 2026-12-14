const { STATUSES, PRIORITIES } = require('../models/Task');
const { isFutureDueDate, parseDueDate } = require('../utils/dateHelpers');

function validateRegister(req, res, next) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password are required' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }
  next();
}

function validateLogin(req, res, next) {
  const { email, password } = req.body;
  if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }
  req.body.email = email.trim().toLowerCase();
  next();
}

function validateTask(req, res, next) {
  const { title, status, priority, dueDate } = req.body;
  if (req.method === 'POST' && !title) {
    return res.status(400).json({ message: 'Title is required' });
  }
  if (status && !STATUSES.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${STATUSES.join(', ')}` });
  }
  if (priority && !PRIORITIES.includes(priority)) {
    return res.status(400).json({ message: `Priority must be one of: ${PRIORITIES.join(', ')}` });
  }
  if (dueDate) {
    if (!parseDueDate(dueDate)) {
      return res.status(400).json({ message: 'Due date is invalid' });
    }
    if (!isFutureDueDate(dueDate)) {
      return res.status(400).json({ message: 'Due date must be after today' });
    }
  }
  next();
}

module.exports = { validateRegister, validateLogin, validateTask };
