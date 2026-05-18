import { body, param, query } from 'express-validator';

const statuses = ['New', 'Contacted', 'Qualified', 'Lost'];
const sources = ['Website', 'Instagram', 'Referral'];

export const leadIdValidator = [
  param('id').isMongoId().withMessage('Lead id must be a valid MongoDB id'),
];

export const listLeadsValidator = [
  query('status').optional().isIn(statuses).withMessage('Invalid lead status'),
  query('source').optional().isIn(sources).withMessage('Invalid lead source'),
  query('search').optional().trim().isLength({ max: 120 }),
  query('sort').optional().isIn(['latest', 'oldest']).withMessage('Sort must be latest or oldest'),
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive number'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 10 })
    .withMessage('Limit cannot exceed 10 records per page'),
];

export const createLeadValidator = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').trim().isEmail().withMessage('A valid email is required').normalizeEmail(),
  body('status').optional().isIn(statuses).withMessage('Invalid lead status'),
  body('source').isIn(sources).withMessage('Invalid lead source'),
];

export const updateLeadValidator = [
  ...leadIdValidator,
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty').isLength({ max: 100 }),
  body('email').optional().trim().isEmail().withMessage('A valid email is required').normalizeEmail(),
  body('status').optional().isIn(statuses).withMessage('Invalid lead status'),
  body('source').optional().isIn(sources).withMessage('Invalid lead source'),
];
