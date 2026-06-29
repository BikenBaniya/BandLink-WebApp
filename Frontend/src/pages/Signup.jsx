import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";
import PasswordInput from "../components/PasswordInput";
import AuthButton from "../components/AuthButton";
import { registerUser } from "../service/api";

function Signup() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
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
      !formData.name ||
      !formData.email ||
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

      const data = new FormData();

      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("password", formData.password);

      // Register User
      const response = await registerUser(data);

      // Send OTP
    

      toast.success(response.data.message);

      navigate("/verify-otp", {
        state: {
          email: formData.email,
        },
      });

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Registration Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <AuthLayout
      title="Join Nepal's Music Community"
      subtitle="Create your BandLink account and start connecting with musicians, bands and live events."
    >

      <form onSubmit={handleSubmit}>

        <AuthInput
          label="Full Name"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
        />

        <AuthInput
          label="Email Address"
          type="email"
          name="email"
          placeholder="Enter your email address"
          value={formData.email}
          onChange={handleChange}
        />

        <PasswordInput
          label="Password"
          name="password"
          placeholder="Create a password"
          value={formData.password}
          onChange={handleChange}
        />

        <PasswordInput
          label="Confirm Password"
          name="confirmPassword"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />

        <AuthButton
          text="Continue"
          loading={loading}
        />

      </form>

      <div className="mt-10 text-center">

        <p className="text-gray-400">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-[#A855F7] hover:text-white font-semibold transition"
          >
            Sign In
          </Link>

        </p>

      </div>

    </AuthLayout>

  );

}

export default Signup;