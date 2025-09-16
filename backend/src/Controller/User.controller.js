import usermodel from "../Models/User.model.js";
import { generatedToken } from "../Utils/generatedtoken.utils.js";
import {comparePassword,hashPassword,} from "../Utils/hashingpassword.utils.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, phone } = req.body;

    const userExists = await usermodel.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await hashPassword(password);

    const user = await usermodel.create({
      name,
      email,
      password: hashedPassword,
      role,
      phone,
    });

    return res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await usermodel.findOne({ email });
    if (!user) return res.status(404).json({ message: "Invalid credentials" });

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    //token generate
    generatedToken(user, res);

    res.json({ message: "Login successful", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUsers = async (req, res) => {
  try {
    const userId = req.user.id
    const users = await usermodel.find({_id:userId}).select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};