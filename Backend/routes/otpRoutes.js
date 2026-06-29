const express = require("express");

const router = express.Router();

const {
    sendOTP,
    verifyOTP,
} = require("../controller/otpController");

// Send OTP
router.post("/send", sendOTP);

// Verify OTP
router.post("/verify", verifyOTP);

module.exports = router;