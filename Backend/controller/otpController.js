const generateOTP = require("../utils/generateOTP");
const sendEmail = require("../utils/sendEmail");
const {
    findUserByEmail,
    saveOTP,
    verifyUser,
} = require("../model/userModel");

// ================= SEND OTP =================

const sendOTP = (req, res) => {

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
                message: "User not found",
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

                    "BandLink Email Verification",

                    `
                    <div style="font-family:Arial;padding:20px">

                        <h2>Welcome to BandLink 🎸</h2>

                        <p>Your verification code is:</p>

                        <h1 style="letter-spacing:8px;color:#7C3AED;">
                            ${otp}
                        </h1>

                        <p>
                            This code will expire in
                            <b>5 minutes</b>.
                        </p>

                    </div>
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

// ================= VERIFY OTP =================

const verifyOTP = (req, res) => {

    const { email, otp } = req.body;

    if (!email || !otp) {

        return res.status(400).json({

            message: "Email and OTP are required",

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

        verifyUser(email, (err) => {

            if (err) {

                return res.status(500).json({

                    message: err.message,

                });

            }

            return res.status(200).json({

                message: "Email Verified Successfully",

            });

        });

    });

};

module.exports = {

    sendOTP,

    verifyOTP,

};