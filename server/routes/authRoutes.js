const express = require("express");
const {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
} = require("../controllers/authController");
const {
  validateRegister,
  validateLogin,
  validateProfile,
  validatePassword,
} = require("../middleware/validate");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", validateRegister, register);
router.post("/login", validateLogin, login);
router.get("/me", protect, getMe);
router.put("/profile", protect, validateProfile, updateProfile);
router.put("/password", protect, validatePassword, changePassword);

module.exports = router;