const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { User, RefreshToken } = require('../config/database');
const { generateAccessToken, generateRefreshToken } = require('../utils/token');

const register = [
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('name').notEmpty(),

  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    try {
      const { email, password, name, role } = req.body;

      const user = await User.create({ email, password, name, role });

      const accessToken = generateAccessToken(user.id);
      const refreshToken = generateRefreshToken(user.id);

      await RefreshToken.create({
        token: refreshToken,
        userId: user.id,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      });

      res.status(201).json({
        user: { id: user.id, email, name, role: user.role },
        // accessToken,
        // refreshToken,
      });
    } catch {
      res.status(409).json({ message: 'User already exists' });
    }
  }
];

const login = [
  body('email').isEmail(),
  body('password').exists(),

  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ message: 'Invalid credentials' });

    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);

    await RefreshToken.create({
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    res.json({
      user: { id: user.id, email, name: user.name, role: user.role },
      accessToken,
      refreshToken,
    });
  }
];

const refresh = async (req, res) => {
  const { refreshToken } = req.body;

  try {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    const token = await RefreshToken.findOne({
      where: { token: refreshToken, userId: decoded.id },
    });

    if (!token || token.expiresAt < new Date())
      return res.status(401).json({ message: 'Invalid refresh token' });

    const accessToken = generateAccessToken(decoded.id);
    res.json({ accessToken });
  } catch {
    res.status(401).json({ message: 'Invalid refresh token' });
  }
};

const logout = async (req, res) => {
  await RefreshToken.destroy({ where: { token: req.body.refreshToken } });
  res.json({ message: 'Logged out successfully' });
};

const me = async (req, res) => {
  res.json({ user: req.user });
};

module.exports = { register, login, refresh, logout, me };
