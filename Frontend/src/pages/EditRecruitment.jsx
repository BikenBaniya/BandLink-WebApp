import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import {
    getRecruitment,
    updateRecruitment,
} from "../service/api";

function EditRecruitment() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        name: "",
        contact_number: "",
        band_id: "",
        role: "",
        experience: "",
        location: "",
        description: "",

    });

    useEffect(() => {

        loadRecruitment();

    }, []);

    const loadRecruitment = async () => {

        try {

            const response = await getRecruitment(id);

            setFormData(response.data);

        } catch (error) {

            toast.error("Failed to load recruitment");

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value,

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await updateRecruitment(id, formData);

            toast.success("Recruitment updated successfully");

            navigate("/recruitment");

        } catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to update recruitment"

            );

        }

    };

    return (

        <div className="min-h-screen bg-[#0F172A] text-white">

            <Navbar />

            <main className="max-w-4xl mx-auto px-8 py-12">

                <h1 className="text-4xl font-bold mb-2">

                    Edit Recruitment

                </h1>

                <p className="text-gray-400 mb-10">

                    Update your recruitment information.

                </p>

                <form
                    onSubmit={handleSubmit}
                    className="bg-[#151B2F] p-8 rounded-2xl border border-[#252C45] space-y-6"
                >                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <input
                        type="text"
                        name="contact_number"
                        value={formData.contact_number}
                        onChange={handleChange}
                        placeholder="Contact Number"
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <input
                        type="number"
                        name="band_id"
                        value={formData.band_id || ""}
                        onChange={handleChange}
                        placeholder="Band ID (Optional)"
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <input
                        type="text"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        placeholder="Role Needed"
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <input
                        type="text"
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        placeholder="Experience"
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Location"
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <textarea
                        rows="5"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Description"
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <button
                        type="submit"
                        className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] py-3 rounded-xl font-semibold transition"
                    >
                        Update Recruitment
                    </button>

                </form>

            </main>

            <Footer />

        </div>

    );

}

export default EditRecruitment;
                    
             
                