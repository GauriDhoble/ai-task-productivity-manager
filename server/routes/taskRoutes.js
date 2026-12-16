const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  validateTask,
  validateTaskUpdate,
  validateId,
} = require("../middleware/validate");
const {
  getTasks,
  getStats,
  getCategories,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

router.use(protect); // is file ke sab routes login maangte hain

router.get("/stats", getStats); // /:id se pehle hi rakhna zaroori hai
router.get("/categories", getCategories);
router.get("/", getTasks);
router.post("/", validateTask, createTask);
router.get("/:id", validateId, getTask);
router.put("/:id", validateId, validateTaskUpdate, updateTask);
router.delete("/:id", validateId, deleteTask);

module.exports = router;