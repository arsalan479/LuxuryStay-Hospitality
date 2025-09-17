import usermodel from "../Models/User.model.js";

// Modify Staff (update profile or role)
export const updateStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const staff = await usermodel.findByIdAndUpdate(id, updates, { new: true });

    if (!staff) return res.status(404).json({ message: "Staff not found" });

    return res
      .status(200)
      .json({ message: "Staff updated successfully", staff });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Modify decativestaffprofile
export const deactivateStaff = async (req, res) => {
  try {
    const { id } = req.params;

    const staff = await usermodel.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    if (!staff) return res.status(404).json({ message: "Staff not found" });

    return res
      .status(200)
      .json({ message: "Staff deactivated successfully", staff });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


// Get all non-admin users (Admin only)
export const getUsers = async (req, res) => {
  try {
    const users = await usermodel
      .find({ role: { $ne: "admin" } })
      .select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
