import { Router } from 'express';
import { validationResult } from 'express-validator';
import Lead from '../models/Lead.js';
import { leadCreateRules, paginatedListRules } from '../utils/validate.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// Public create
router.post('/', leadCreateRules, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { fullName, phone, problem = '' } = req.body;
  const lead = await Lead.create({ fullName, phone, problem });
  res.status(201).json({ id: lead.id });
});

// Private list with pagination + sort + search
router.get('/', requireAuth, paginatedListRules, async (req, res) => {
  const { page = 1, limit = 10, sort = 'createdAt', order = 'desc', q } = req.query;
  const filter = q ? { $or: [
    { fullName: { $regex: q, $options: 'i' } },
    { phone: { $regex: q, $options: 'i' } },
    { problem: { $regex: q, $options: 'i' } }
  ] } : {};

  const total = await Lead.countDocuments(filter);
  const items = await Lead
    .find(filter)
    .sort({ [sort]: order === 'asc' ? 1 : -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({
    page: Number(page),
    limit: Number(limit),
    total,
    pages: Math.ceil(total / limit),
    items
  });
});

export default router;
