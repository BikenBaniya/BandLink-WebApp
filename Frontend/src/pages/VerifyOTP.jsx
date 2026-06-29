import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import AuthLayout from "../components/AuthLayout";
import AuthButton from "../components/AuthButton";

import { verifyOTP, sendOTP } from "../service/api";

function VerifyOTP() {

    const navigate = useNavigate();

    const location = useLocation();

    const email = location.state?.email || "";

    const [otp, setOtp] = useState("");

    const [loading, setLoading] = useState(false);

    const handleVerify = async (e) => {

        e.preventDefault();

        if (otp.length !== 6) {

            toast.error("Please enter a valid 6-digit OTP");

            return;

        }

        try {

            setLoading(true);

            const response = await verifyOTP(email, otp);

            toast.success(response.data.message);

            navigate("/login");

        }

        catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Verification Failed"

            );

        }

        finally {

            setLoading(false);

        }

    };

    const handleResend = async () => {

        try {

            await sendOTP(email);

            toast.success("OTP Sent Again");

        }

        catch {

            toast.error("Failed to resend OTP");

        }

    };

    return (

        <AuthLayout

            title="Verify Your Email"

            subtitle={`Enter the 6-digit verification code sent to ${email}`}

        >

            <form onSubmit={handleVerify}>

                <label className="block text-gray-300 mb-3">

                    Verification Code

                </label>

                <input

                    type="text"

                    maxLength={6}

                    value={otp}

                    onChange={(e) =>

                        setOtp(e.target.value)

                    }

                    placeholder="Enter OTP"

                    className="
                    w-full
                    bg-[#0F172A]
                    border
                    border-[#2B314A]
                    rounded-xl
                    px-5
                    py-4
                    text-white
                    text-center
                    tracking-[10px]
                    text-2xl
                    placeholder:text-gray-500
                    focus:outline-none
                    focus:border-[#7C3AED]
                    focus:ring-2
                    focus:ring-[#7C3AED]/30
                    mb-8
                    "

                />

                <AuthButton

                    text="Verify OTP"

                    loading={loading}

                />

            </form>

            <div className="mt-8 text-center">

                <button

                    onClick={handleResend}

                    className="text-[#A855F7] hover:text-white transition"

                >

                    Resend OTP

                </button>

            </div>

        </AuthLayout>

    );

}

export default VerifyOTP;