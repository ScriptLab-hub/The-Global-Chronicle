import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from './User';

const router = express.Router();

const jwtSecret = process.env.JWT_SECRET || 'a-very-secret-key-that-should-be-in-env';

// REGISTER a new user
router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: "Please provide username and password." });
  }

  try {
    let user = await User.findOne({ username });
    if (user) return res.status(400).json({ message: "User already exists." });

    const isFirstUser = (await User.countDocuments()) === 0;
    const role = isFirstUser ? 'admin' : 'user';

    user = new User({ username, password, role });
    await user.save();

    res.status(201).json({ message: "User registered successfully.", role: user.role });
  } catch (error) {
    res.status(500).json({ message: "Server error during registration." });
  }
});

// LOGIN a user
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "Invalid credentials." });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials." });

    const payload = { user: { id: user.id, username: user.username, role: user.role } };
    const token = jwt.sign(payload, jwtSecret, { expiresIn: '1h' });

    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: "Server error during login." });
  }
});

export default router;