import userModel from "../models/user.model";

function createToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
}

export async function registerController(req, res) {
  try {
    const { name, email, password } = req.body;

    if ((!name, !email, !password)) {
      return res.status(400).json({
        success: false,
        message: "All Fields are required",
      });
    }

    const userAlreadyExist = await userModel.findOne({
      email,
    });

    if (userAlreadyExist) {
      return res.status(400).json({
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
    console.error("Register Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}
