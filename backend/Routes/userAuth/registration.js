import express from "express";
import { userDB } from "../../models/user.js";
import bcrypt from "bcrypt";


const router = express.Router();

//registration route
router.post('/', async (req, res) => {
    const { fullName,username, email, password, role,terms } = req.body;
    if (!username || !email || !password || !role||!terms) {
        return res.status(400).json({ message: "missing fields" });
    }
    try {
        // checking if user already exist
        const userExist = await userDB.findOne({ email });
        if (userExist) {
            return res.status(400).json({ message: "User already exists" });
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const newUser= { fullName,username, email, password:hashedPassword, role,terms };

        const createUser=await userDB.create(newUser);
        return res.status(200).json({message:"User registered successfully",
            
        })
    } catch (error) {
            console.error("Error: ",error);
            return res.status(500).json({message:"Internal server error"});
    }
})

export default router