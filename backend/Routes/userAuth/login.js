import express from "express";
import { userDB } from "../../models/user.js";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';
import dotenv from "dotenv";
dotenv.config();
const router = express.Router();
// login route


router.post('/', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "missing fields" });
    }
    try {
        const userExist = await userDB.findOne({ email });
        if (!userExist) {
            return res.status(404).json({ message: "User not found" });
        }
        // checking password
        const checkPassword = await bcrypt.compare(password, userExist.password);
        if (!checkPassword) {
            return res.status(404).json({ message: "Invalid credentials" })
        }

        // json token

        const token = jwt.sign(
            { userId: userExist._id, email: userExist.email, role: userExist.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        return res.status(200).json({
            message: "Login successful",
            token: token
        });
    } catch (error) {
        console.error("Error: ", error);
        return res.status(500).json({ message: "Internal server error" });
    }
})

export default router;