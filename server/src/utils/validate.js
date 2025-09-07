import { body, query } from 'express-validator';

export const leadCreateRules = [
  body('fullName')
    .trim()
    .notEmpty().withMessage('ФИО обязательно')
    .isLength({ min: 3, max: 120 }).withMessage('Длина 3–120 символов'),
  body('phone')
    .trim()
    .notEmpty().withMessage('Телефон обязателен')
    .matches(/^\+?\d[\d\s\-()]{8,}$/).withMessage('Неверный формат телефона'),
  body('problem')
    .optional()
    .trim()
    .isLength({ max: 2000 }).withMessage('Макс. 2000 символов')
];

export const paginatedListRules = [
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  query('sort').optional().isIn(['createdAt','fullName','phone']).withMessage('Bad sort field'),
  query('order').optional().isIn(['asc','desc']).withMessage('Bad order'),
  query('q').optional().trim().isLength({ min: 1, max: 120 })
];
