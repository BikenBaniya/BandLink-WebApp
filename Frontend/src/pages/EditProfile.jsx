import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import {
    getProfile,
    updateProfile,
} from "../service/api";

function EditProfile() {

    const navigate = useNavigate();

    const [preview, setPreview] = useState(null);

    const [formData, setFormData] = useState({

        name: "",
        email: "",
        phone: "",
        address: "",
        bio: "",
        image: null,

    });

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const response = await getProfile();

            setFormData({

                name: response.data.name || "",
                email: response.data.email || "",
                phone: response.data.phone || "",
                address: response.data.address || "",
                bio: response.data.bio || "",
                image: null,

            });

            if (response.data.image) {

                setPreview(
                    `${import.meta.env.VITE_API_URL}/uploads/${response.data.image}`
                );

            }

        } catch (error) {

            toast.error("Failed to load profile");

        }

    };

    const handleChange = (e) => {

        if (e.target.name === "image") {

            const file = e.target.files[0];

            setFormData({

                ...formData,

                image: file,

            });

            if (file) {

                setPreview(
                    URL.createObjectURL(file)
                );

            }

        } else {

            setFormData({

                ...formData,

                [e.target.name]: e.target.value,

            });

        }

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const data = new FormData();

            data.append("name", formData.name);
            data.append("phone", formData.phone);
            data.append("address", formData.address);
            data.append("bio", formData.bio);

            if (formData.image) {

                data.append("image", formData.image);

            }

            await updateProfile(data);

            toast.success("Profile updated successfully");

            navigate("/my-profile");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to update profile"
            );

        }

    };

    return (

        <div className="min-h-screen bg-[#0F172A] text-white">

            <Navbar />

            <main className="max-w-4xl mx-auto px-8 py-12">

                <h1 className="text-4xl font-bold mb-2">

                    Edit Profile

                </h1>

                <p className="text-gray-400 mb-10">

                    Update your profile information.

                </p>

                <form
                    onSubmit={handleSubmit}
                    className="bg-[#151B2F] border border-[#252C45] rounded-2xl p-8 space-y-6"
                >                    {preview && (

                        <div className="flex justify-center">

                            <img
                                src={preview}
                                alt="Profile"
                                className="w-36 h-36 rounded-full object-cover border-4 border-[#7C3AED]"
                            />

                        </div>

                    )}

                    <input
                        type="file"
                        name="image"
                        accept="image/*"
                        onChange={handleChange}
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <input
                        type="email"
                        value={formData.email}
                        readOnly
                        className="w-full bg-[#1E293B] border border-[#334155] rounded-xl px-4 py-3 text-gray-400 cursor-not-allowed"
                    />

                    <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone Number"
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Address"
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <textarea
                        rows="5"
                        name="bio"
                        value={formData.bio}
                        onChange={handleChange}
                        placeholder="Bio"
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <div className="grid grid-cols-2 gap-4">

                        <button
                            type="button"
                            onClick={() => navigate("/my-profile")}
                            className="bg-gray-600 hover:bg-gray-700 py-3 rounded-xl font-semibold transition"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="bg-[#7C3AED] hover:bg-[#6D28D9] py-3 rounded-xl font-semibold transition"
                        >
                            Save Changes
                        </button>

                    </div>

                </form>

            </main>

            <Footer />

        </div>

    );

}

export default EditProfile;

                