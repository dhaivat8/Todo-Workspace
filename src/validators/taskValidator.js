const { body, validationResult } = require('express-validator');

const taskValidator = [
    body('title')
        .notEmpty()
        .withMessage('Title is required')
        .isString()
        .withMessage('Title must be a string')
        .isLength({ max: 100 })
        .withMessage('Title must not exceed 100 characters'),

    body('description')
        .optional()
        .isString()
        .withMessage('Description must be a string'),

    body('dueDate')
        .optional()
        .isISO8601()
        .withMessage('Due date must be a valid date'),

    body('parentTaskId')
        .optional()
        .isMongoId()
        .withMessage('Parent task ID must be a valid MongoDB ID'),

    body('recurrence')
        .optional()
        .isString()
        .withMessage('Recurrence must be a string'),

    body('status')
        .optional()
        .isIn(['pending', 'in-progress', 'completed'])
        .withMessage('Status must be one of: pending, in-progress, completed'),

    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

module.exports = taskValidator;