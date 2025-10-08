const { validationResult } = require('express-validator');
const { hashPassword, comparePassword } = require('../utils/password');
const { signToken } = require('../utils/token');
const userService = require('../services/userService');

async function register(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, password } = req.body;

  try {
    const existingUser = await userService.findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const passwordHash = await hashPassword(password);
    const newUser = await userService.createUser({ name, email, passwordHash });

    const token = signToken({ userId: newUser.id, email: newUser.email });

    return res.status(201).json({
      user: newUser,
      token
    });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to register', error: error.message });
  }
}

async function login(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    const user = await userService.findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await comparePassword(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = signToken({ userId: user.id, email: user.email });
    const { password_hash, ...safeUser } = user;

    return res.json({
      user: {
        id: safeUser.id,
        name: safeUser.name,
        email: safeUser.email,
        role: safeUser.role
      },
      token
    });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to login', error: error.message });
  }
}

async function profile(req, res) {
  try {
    const user = await userService.getUserById(req.user.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.json({ user });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to fetch profile', error: error.message });
  }
}

module.exports = {
  register,
  login,
  profile
};
