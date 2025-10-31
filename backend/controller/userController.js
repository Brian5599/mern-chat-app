import User from "../models/userModel";

const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
  } catch (error) {
    console.error("Error fetching user profile:", error.message);
    res.status(500).json({ error: error.message });
  }
};
