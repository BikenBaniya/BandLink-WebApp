const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const {
    createUser,
    findUserByEmail,
    getUserById,
    updateUserProfile,
} = require("../model/userModel");

// ================= REGISTER =================

const registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const image = req.file ? req.file.filename : null;

        if (!name || !email || !password) {

            return res.status(400).json({
                message: "All fields are required",
            });

        }

        if (!email.endsWith("@gmail.com")) {

            return res.status(400).json({
                message: "Only Gmail addresses are allowed",
            });

        }

        const passwordRegex =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

        if (!passwordRegex.test(password)) {

            return res.status(400).json({
                message:
                    "Password must be at least 8 characters with uppercase, lowercase and number.",
            });

        }

        findUserByEmail(email, async (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: err.message,
                });

            }

            if (result.length > 0) {

                return res.status(400).json({
                    message: "Email already exists",
                });

            }

            const hashedPassword = await bcrypt.hash(password, 10);

            createUser(
                name,
                email,
                hashedPassword,
                image,
                (err) => {

                    if (err) {

                        return res.status(500).json({
                            message: err.message,
                        });

                    }

                    return res.status(201).json({
                        message: "Account Created Successfully",
                    });

                }
            );

        });

    } catch (error) {

        return res.status(500).json({
            message: error.message,
        });

    }

};

// ================= LOGIN =================

const loginUser = (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {

        return res.status(400).json({
            message: "Email and Password are required",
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
                message: "Email is not registered",
            });

        }

        const user = result[0];

        if (!user.is_verified) {

            return res.status(403).json({
                message: "Please verify your email before logging in.",
            });

        }

        const match = await bcrypt.compare(
            password,
            user.password
        );

        if (!match) {

            return res.status(401).json({
                message: "Invalid Password",
            });

        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d",
            }
        );

        return res.status(200).json({
            message: "Login Successful",
            token,
            user,
        });

    });

};
// ================= GET PROFILE =================

const getProfile = (req, res) => {

    getUserById(req.user.id, (err, result) => {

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

        return res.status(200).json(result[0]);

    });

};

// ================= UPDATE PROFILE =================

const updateProfile = (req, res) => {

    const {
        name,
        phone,
        address,
        bio,
    } = req.body;

    const image = req.file ? req.file.filename : null;

    updateUserProfile(
        req.user.id,
        name,
        phone,
        address,
        bio,
        image,
        (err) => {

            if (err) {

                return res.status(500).json({
                    message: err.message,
                });

            }

            return res.status(200).json({
                message: "Profile updated successfully",
            });

        }
    );

};

// ================= EXPORTS =================

module.exports = {

    registerUser,

    loginUser,

    getProfile,

    updateProfile,

};