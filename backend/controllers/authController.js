import User from "../models/User.js";
import jwt from "jsonwebtoken";
import { sendWelcomeEmail } from "../utils/emailService.js";

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. create user
    const user = await User.create({ name, email, password });

    // 2. send welcome email (non-blocking)
    sendWelcomeEmail(email).catch((err) => {
      console.error("Error sending welcome email:", err);
    });

    // 3. generate token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 4. send response
    res.status(201).json({
      message: "User created successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
