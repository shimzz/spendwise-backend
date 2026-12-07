const User = require("../models/User");
const Transaction = require("../models/Transaction");

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({})
      .select("-password")
      .sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSystemStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalTransactions = await Transaction.countDocuments();

    // Pichle 24 ghante ka calculation (Bina kisi timezone masle ke)
    const last24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const todayTransactions = await Transaction.countDocuments({
      createdAt: { $gte: last24Hours },
    });

    res.status(200).json({
      totalUsers,
      totalTransactions,
      todayTransactions,
    });
  } catch (error) {
    console.error("Stats Error:", error);
    res.status(500).json({ message: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.role === "admin")
      return res.status(400).json({ message: "Cannot delete an admin user" });

    await user.deleteOne();
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllUsers, getSystemStats, deleteUser };
