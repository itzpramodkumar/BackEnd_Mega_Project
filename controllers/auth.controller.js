import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/auth.user.model.js";

/**
 * @desc   Signup Controller
 * @route  POST /api/auth/signup
 * @access Public
 */
export const signup = async (req, res) => {
  console.log("KEYS:", Object.keys(req.body));
  console.log(req.body);
  console.log("confirmPassword 👉", req.body.confirmPassword);

  try {
    const { name, email, password, confirmPassword } = req.body;

    // 1️⃣ validation
    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // 2️⃣ confirm password check
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Password and confirm password do not match",
      });
    }

    // 3️⃣ check existing user
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    // 4️⃣ hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 5️⃣ create user (confirmPassword AS-IT-IS)
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      confirmPassword,
    });

    return res.status(201).json({
      success: true,
      message: "Signup successful",
      data: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("Signup error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Signup failed",
    });
  }
};

/**
 * @desc   Login Controller
 * @route  POST /api/auth/login
 * @access Public
 */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // 2️⃣ find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // 3️⃣ password compare
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // 🔐 SAFETY CHECK (important fix)
    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is missing in environment variables");
      return res.status(500).json({
        success: false,
        message: "Server configuration error",
      });
    }

    // 4️⃣ generate token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        token,
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
        },
      },
    });
  } catch (error) {
    console.log("Login error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};
