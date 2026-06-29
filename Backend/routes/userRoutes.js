const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
    registerUser,
    loginUser,
} = require("../controller/userController");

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

module.exports = router;