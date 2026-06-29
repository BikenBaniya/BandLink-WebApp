import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";

import { forgotPassword } from "../service/api";

function ForgotPassword() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [email, setEmail] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!email) {

            toast.error("Please enter your email");

            return;

        }

        try {

            setLoading(true);

            const response = await forgotPassword(email);

            toast.success(response.data.message);

            navigate("/reset-password", {
                state: {
                    email,
                },
            });

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to send OTP"
            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <AuthLayout
            title="Forgot Password"
            subtitle="Enter your Gmail address and we'll send you a password reset OTP."
        >

            <form onSubmit={handleSubmit}>

                <AuthInput
                    label="Email Address"
                    type="email"
                    name="email"
                    placeholder="Enter your Gmail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <AuthButton
                    text="Send OTP"
                    loading={loading}
                />

            </form>

            <div className="mt-10 text-center">

                <p className="text-gray-400">

                    Remember your password?{" "}

                    <Link
                        to="/login"
                        className="text-[#A855F7] hover:text-white font-semibold transition"
                    >
                        Login
                    </Link>

                </p>

            </div>

        </AuthLayout>

    );

}

export default ForgotPassword;