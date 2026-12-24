import userModel from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

function createToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
}

export async function registerController(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All Fields are required",
      });
    }

    const userAlreadyExist = await userModel.findOne({
      email,
    });

    if (userAlreadyExist) {
      return res.status(409).json({
        success: false,
        message: "User already Exists",
      });
    }

    const hashPassword = await bcryptjs.hash(password, 10);

    const user = await userModel.create({
      name,
      email,
      password: hashPassword,
    });

    const token = createToken(user._id);
    res.cookie("token", token);

    res.status(201).json({
      success: true,
      message: "User register Successfully",
      user,
      token,
    });
  } catch (error) {
    console.error("Register Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Server Error",
      token,
      user,
    });
  }
}

export async function loginController(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All Fields are required",
      });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const isPassMatched = await bcryptjs.compare(password, user.password);

    if (!isPassMatched) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const token = createToken(user._id);
    res.cookie("token", token);

    res.status(200).json({
      token,
      user,
      success: true,
      message: "User Login Successfully",
    });
  } catch (error) {
    console.error("Login Error: ", error.message);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}

export async function getUser(req, res) {
  try {
    const user = await userModel
      .findOne({
        _id: req.user.id,
      })
      .select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User Data Fetched Successfully",
      user,
    });
  } catch (error) {
    console.error("Get User Error: ", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}
