const bcrypt = require("bcrypt");

const generateOTP = require("../utils/generateOTP");
const sendEmail = require("../utils/sendEmail");

const {
    findUserByEmail,
    saveOTP,
    updatePassword,
} = require("../model/userModel");

// ================= SEND RESET OTP =================

const forgotPassword = (req, res) => {

    const { email } = req.body;

    if (!email) {

        return res.status(400).json({
            message: "Email is required",
        });

    }

    findUserByEmail(email, (err, result) => {

        if (err) {

            return res.status(500).json({
                message: err.message,
            });

        }

        if (result.length === 0) {

            return res.status(404).json({
                message: "Email not found",
            });

        }

        const otp = generateOTP();

        const expiry = new Date(Date.now() + 5 * 60 * 1000);

        saveOTP(email, otp, expiry, async (err) => {

            if (err) {

                return res.status(500).json({
                    message: err.message,
                });

            }

            try {

                await sendEmail(

                    email,

                    "BandLink Password Reset",

                    `
                    <h2>Password Reset</h2>

                    <p>Your OTP is:</p>

                    <h1>${otp}</h1>

                    <p>This OTP expires in 5 minutes.</p>
                    `

                );

                return res.status(200).json({

                    message: "OTP sent successfully",

                });

            }

            catch (error) {

                return res.status(500).json({

                    message: "Failed to send email",

                });

            }

        });

    });

};

// ================= RESET PASSWORD =================

const resetPassword = async (req, res) => {

    const { email, otp, password } = req.body;

    if (!email || !otp || !password) {

        return res.status(400).json({

            message: "All fields are required",

        });

    }

    findUserByEmail(email, async (err, result) => {

        if (err) {

            return res.status(500).json({

                message: err.message,

            });

        }

        if (result.length === 0) {

            return res.status(404).json({

                message: "User not found",

            });

        }

        const user = result[0];

        if (user.otp !== otp) {

            return res.status(400).json({

                message: "Invalid OTP",

            });

        }

        if (new Date() > new Date(user.otp_expiry)) {

            return res.status(400).json({

                message: "OTP Expired",

            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        updatePassword(email, hashedPassword, (err) => {

            if (err) {

                return res.status(500).json({

                    message: err.message,

                });

            }

            return res.status(200).json({

                message: "Password Updated Successfully",

            });

        });

    });

};

module.exports = {

    forgotPassword,

    resetPassword,

};