const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");
const verifyToken = require("../middleware/auth");

const {
    registerUser,
    loginUser,
    getProfile,
    updateProfile,
} = require("../controller/userController");

// ================= AUTH =================

// Register
router.post(
    "/register",
    upload.single("image"),
    registerUser
);

// Login
router.post(
    "/login",
    loginUser
);

// ================= PROFILE =================

// Get Logged-in User Profile
router.get(
    "/profile",
    verifyToken,
    getProfile
);

// Update Profile
router.put(
    "/profile",
    verifyToken,
    upload.single("image"),
    updateProfile
);

module.exports = router;