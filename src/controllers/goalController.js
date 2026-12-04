const Goal = require("../models/Goal");

// Nayi Goal banayein
const createGoal = async (req, res) => {
  try {
    const { title, targetAmount, targetDate, currentAmount } = req.body;
    const goal = await Goal.create({
      user: req.user.id,
      title,
      targetAmount,
      targetDate,
      currentAmount: currentAmount || 0,
    });
    res.status(201).json(goal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Saari Goals lein
const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user.id }).sort({
      createdAt: -1,
    });
    res.status(200).json(goals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Goal mein paisa add karein (Contribute)
const updateGoalProgress = async (req, res) => {
  try {
    const { amount } = req.body;
    const goal = await Goal.findById(req.params.id);

    if (!goal) return res.status(404).json({ message: "Goal not found" });
    if (goal.user.toString() !== req.user.id)
      return res.status(401).json({ message: "Not authorized" });

    goal.currentAmount += Number(amount);
    await goal.save();

    res.status(200).json(goal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Goal delete karein
const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);
    if (!goal) return res.status(404).json({ message: "Goal not found" });
    if (goal.user.toString() !== req.user.id)
      return res.status(401).json({ message: "Not authorized" });

    await goal.deleteOne();
    res.status(200).json({ id: req.params.id, message: "Goal deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createGoal, getGoals, updateGoalProgress, deleteGoal };
