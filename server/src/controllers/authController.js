const User = require('../models/User');
const generateToken = require('../utils/generateToken');

function userPayload(user) {
  return { id: user._id, name: user.name, email: user.email };
}

// POST /api/auth/register
async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password });
    res.status(201).json({ user: userPayload(user), token: generateToken(user._id) });
  } catch (err) {
    next(err);
  }
}

// POST /api/auth/login
async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({ user: userPayload(user), token: generateToken(user._id) });
  } catch (err) {
    next(err);
  }
}

// GET /api/auth/me
function me(req, res) {
  res.json({ user: userPayload(req.user) });
}

module.exports = { register, login, me };
