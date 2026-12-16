const { body, param, validationResult } = require("express-validator");

const handleErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg });
  }
  next();
};

exports.validateRegister = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters"),
  handleErrors,
];

exports.validateLogin = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
  handleErrors,
];

exports.validateTask = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required")
    .isLength({ max: 1000 })
    .withMessage("Description must be 1000 characters or less"),
  body("priority")
    .optional()
    .isIn(["low", "medium", "high"])
    .withMessage("Invalid priority"),
  body("status")
    .optional()
    .isIn(["todo", "in-progress", "done"])
    .withMessage("Invalid status"),
  body("deadline")
    .optional({ values: "falsy" })
    .isISO8601()
    .withMessage("Invalid deadline"),
  handleErrors,
];

exports.validateTaskUpdate = [
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty"),
  body("description")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Description cannot be empty")
    .isLength({ max: 1000 })
    .withMessage("Description must be 1000 characters or less"),
  body("priority")
    .optional()
    .isIn(["low", "medium", "high"])
    .withMessage("Invalid priority"),
  body("status")
    .optional()
    .isIn(["todo", "in-progress", "done"])
    .withMessage("Invalid status"),
  body("deadline")
    .optional({ values: "falsy" })
    .isISO8601()
    .withMessage("Invalid deadline"),
  handleErrors,
];

exports.validateId = [
  param("id").isMongoId().withMessage("Invalid task id"),
  handleErrors,
];
exports.validateAi = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required for AI suggestions"),
  handleErrors,
];

exports.validateProfile = [
  body("name").trim().notEmpty().withMessage("Name is required")
    .isLength({ max: 60 }).withMessage("Name must be 60 characters or less"),
  handleErrors,
];

exports.validatePassword = [
  body("currentPassword").notEmpty().withMessage("Current password is required"),
  body("newPassword").isLength({ min: 8 }).withMessage("New password must be at least 8 characters"),
  body("confirmPassword")
    .custom((value, { req }) => value === req.body.newPassword)
    .withMessage("Passwords do not match"),
  handleErrors,
];