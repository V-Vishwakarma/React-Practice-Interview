const UserModel = require("../Models/User");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // Check if user already exists
        const userExists = await UserModel.findOne({ email });
        if (userExists) {
            return res.status(409)
                .json({ message: "User already exists, you can login", sucess: false });
        }
        // Create new user
        const newUser = new UserModel({ name, email, password });
        newUser.password = await bcrypt.hash(password, 10); // Hash the password before saving
        await newUser.save();
        res.status(201).json({
            message: "User created successfully",
            success: true
        });
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        // Check if user not exists
        const userExists = await UserModel.findOne({ email });
        if (!userExists) {
            return res.status(403)
                .json({ message: "User not exists,please signUp", sucess: false });
        }
        // Is the user is valid or not
        const isPassValid = await bcrypt.compare(password, userExists.password)
        if (!isPassValid) {
            return res.status(403)
                .json({ message: "Password is incorrect", sucess: false });
        }
        // Create JWT token
        const jwtToken = jwt.sign(
            { email: userExists.email, _id: userExists._id },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        )
        res.status(200).json({
            message: "User Logged in successfully",
            success: true,
            jwtToken,
            email,
            name: userExists.name,
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}

module.exports = {
    signup,
    login
}