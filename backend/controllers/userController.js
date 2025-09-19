// login and signup logic
import userModel from "../models/useModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

// Utility to create JWT token
const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "3d" }); // ✅ added expiration for security
};

// =========================
// LOGIN USER
// =========================
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(400).json({ success: false, message: "User doesn't exist" }); // ✅ added 'return' to prevent double response
        }

        const isMatched = await bcrypt.compare(password, user.password);

        if (!isMatched) {
            return res.status(400).json({ success: false, message: "Invalid credentials" }); // ✅ return and better status code
        }

        const token = createToken(user._id);
        return res.status(200).json({ success: true, token }); // ✅ added status code and return

    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Login failed" }); // ✅ consistent error response
    }
};

// =========================
// REGISTER USER
// =========================
const registerUser = async (req, res) => {
    const { name, password, email } = req.body;

    try {
        const exists = await userModel.findOne({ email });

        if (exists) {
            return res.status(400).json({ success: false, message: "User already exists" }); // ✅ fixed typo in "exists"
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({ success: false, message: "Please enter a valid email" });
        }

        if (password.length < 8) {
            return res.status(400).json({ success: false, message: "Password must be at least 8 characters" });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create and save user
        const newUser = new userModel({
            name,
            email,
            password: hashedPassword
        });

        const user = await newUser.save();

        const token = createToken(user._id);
        return res.status(201).json({ success: true, token }); // ✅ return created response

    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Registration failed" }); // ✅ handled properly
    }
};

export { loginUser, registerUser };
