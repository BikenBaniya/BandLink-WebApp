import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";
import PasswordInput from "../components/PasswordInput";
import AuthButton from "../components/AuthButton";

import { loginUser } from "../service/api";

function Login() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!formData.email || !formData.password) {

            toast.error("Please fill in all fields");

            return;

        }

        try {

            setLoading(true);

            const response = await loginUser(formData);

            // Save token
            localStorage.setItem(
                "token",
                response.data.token
            );

            // Save logged-in user
            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            toast.success(response.data.message);

            navigate("/dashboard");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Login Failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <AuthLayout
            title="Welcome Back"
            subtitle="Access your bands, discover live events, and continue your musical journey."
        >

            <form onSubmit={handleSubmit}>

                <AuthInput
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                />

                <PasswordInput
                    label="Password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                />

                <div className="flex items-center justify-between mb-8">

                    <label className="flex items-center gap-3 text-gray-400 text-sm cursor-pointer">

                        <input
                            type="checkbox"
                            className="accent-[#7C3AED]"
                        />

                        Remember Me

                    </label>

                    <Link
                        to="/forgot-password"
                        className="text-[#A855F7] hover:text-white transition"
                    >
                        Forgot Password?
                    </Link>

                </div>

                <AuthButton
                    text="Sign In"
                    loading={loading}
                />

            </form>

            <div className="mt-10 text-center">

                <p className="text-gray-400">

                    Don't have an account?{" "}

                    <Link
                        to="/signup"
                        className="text-[#A855F7] hover:text-white font-semibold transition"
                    >
                        Create Account
                    </Link>

                </p>

            </div>

        </AuthLayout>

    );

}

export default Login;