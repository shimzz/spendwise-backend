const express = require("express");
const router = express.Router();
const {
  createGoal,
  getGoals,
  updateGoalProgress,
  deleteGoal,
} = require("../controllers/goalController");
const { protect } = require("../middleware/authMiddleware");

// Sirf logged-in users hi goals access kar sakein
router.use(protect);

router.route("/").get(getGoals).post(createGoal);

router.route("/:id").put(updateGoalProgress).delete(deleteGoal);

module.exports = router;
