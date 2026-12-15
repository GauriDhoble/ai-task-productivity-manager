const express = require("express");
const protect = require("../middleware/authMiddleware");
const { validateAi } = require("../middleware/validate");
const { breakdown, description } = require("../controllers/aiController");

const router = express.Router();

router.use(protect);

router.post("/breakdown", validateAi, breakdown);
router.post("/description", validateAi, description);

module.exports = router;