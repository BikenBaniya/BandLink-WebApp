import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import AuthLayout from "../components/AuthLayout";
import PasswordInput from "../components/PasswordInput";
import AuthButton from "../components/AuthButton";

import { resetPassword } from "../service/api";

function ResetPassword() {

    const navigate = useNavigate();

    const location = useLocation();

    const email = location.state?.email || "";

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        otp: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (
            !formData.otp ||
            !formData.password ||
            !formData.confirmPassword
        ) {

            toast.error("Please fill in all fields");

            return;

        }

        if (formData.password !== formData.confirmPassword) {

            toast.error("Passwords do not match");

            return;

        }

        try {

            setLoading(true);

            const response = await resetPassword(

                email,

                formData.otp,

                formData.password

            );

            toast.success(response.data.message);

            navigate("/login");

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Password Reset Failed"

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <AuthLayout
            title="Reset Password"
            subtitle={`Reset password for ${email}`}
        >

            <form onSubmit={handleSubmit}>

                <div className="mb-6">

                    <label className="block text-gray-300 mb-2">

                        OTP Code

                    </label>

                    <input
                        type="text"
                        name="otp"
                        value={formData.otp}
                        onChange={handleChange}
                        placeholder="Enter 6-digit OTP"
                        className="
                        w-full
                        rounded-xl
                        border
                        border-[#2B314A]
                        bg-[#0F172A]
                        px-4
                        py-4
                        text-white
                        placeholder:text-gray-500
                        focus:outline-none
                        focus:border-[#7C3AED]
                        "
                    />

                </div>

                <PasswordInput
                    label="New Password"
                    name="password"
                    placeholder="Enter new password"
                    value={formData.password}
                    onChange={handleChange}
                />

                <PasswordInput
                    label="Confirm Password"
                    name="confirmPassword"
                    placeholder="Confirm new password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                />

                <AuthButton
                    text="Reset Password"
                    loading={loading}
                />

            </form>

        </AuthLayout>

    );

}

export default ResetPassword;