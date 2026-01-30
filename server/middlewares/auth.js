const jwt = require("jsonwebtoken");
require("dotenv").config();
const User = require("../models/User");

// Auth middleware
exports.auth = async (req, res, next) => {
    try {
        //Extract the token
        let token = req.cookies.token || req.body.token || req.header("Authorization")?.replace("Bearer ", "");

        // remove quotes if present
        if (token?.startsWith('"') && token?.endsWith('"')) {
            token = token.slice(1, -1);
        }

        console.log("🔥 Incoming Token:", token);

        if (!token) {
            return res.status(401).json({ success: false, message: 'Token is missing' });
        }

        try {
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            console.log("decode= ", decode);
            req.user = decode;
        } catch (err) {
            return res.status(401).json({ success: false, message: 'Token is invalid' });
        }

        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: 'Something went wrong while validating the token' });
    }
};
// Role-based middlewares
exports.isStudent = (req, res, next) => {
    try {
        if (req.user.accountType !== "Student") {
            return res.status(403).json({
                success: false,
                message: 'This route is for Students only',
            });
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'User role cannot be verified, please try again',
        });
    }
};

exports.isInstructor = (req, res, next) => {
    try {
        if (req.user.accountType !== "Instructor") {
            return res.status(403).json({
                success: false,
                message: 'This route is for Instructors only',
            });
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'User role cannot be verified, please try again',
        });
    }
};

exports.isAdmin = (req, res, next) => {
    try {
        if (req.user.accountType !== "Admin") {
            return res.status(403).json({
                success: false,
                message: 'This route is for Admins only',
            });
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'User role cannot be verified, please try again',
        });
    }
};
