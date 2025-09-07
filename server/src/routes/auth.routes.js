import { Router } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { env } from '../config/env.js';

const router = Router();

router.post('/login', [
  body('email').isEmail().withMessage('Введите корректный email'),
  body('password').isLength({ min: 8 }).withMessage('Минимум 8 символов')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Неверные учетные данные' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: 'Неверные учетные данные' });

  const token = jwt.sign({ uid: user.id, email: user.email }, env.jwtSecret, { expiresIn: env.jwtExpires });
  res.json({ token, user: { email: user.email } });
});

export default router;
