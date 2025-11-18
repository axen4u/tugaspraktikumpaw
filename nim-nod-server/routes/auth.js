const express = require('express');
const router = express.Router();
const User = require('../model/user');

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userExist = await User.findOne({ where: { email } });
    if (userExist) return res.status(400).json({ error: 'Email sudah terdaftar' });

    const newUser = await User.create({ name, email, password });
    res.status(201).json({ message: 'User registered successfully', user: newUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email, password } });
    if (!user) return res.status(400).json({ error: 'Email atau password salah' });

    res.json({ message: 'Login successful', user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
