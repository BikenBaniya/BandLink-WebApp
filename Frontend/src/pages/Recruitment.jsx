import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import RecruitmentCard from "../components/RecruitmentCard";

import {
    createRecruitment,
    getRecruitments,
} from "../service/api";

function Recruitment() {

    const [recruitments, setRecruitments] = useState([]);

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

        loadRecruitments();

    }, []);

    const loadRecruitments = async () => {

        try {

            const response = await getRecruitments();

            setRecruitments(response.data);

        } catch (error) {

            toast.error("Failed to load recruitments");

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

        if (

            !formData.name ||
            !formData.contact_number ||
            !formData.role ||
            !formData.experience ||
            !formData.location ||
            !formData.description

        ) {

            toast.error("Please fill all required fields");

            return;

        }

        try {

            await createRecruitment(formData);

            toast.success("Recruitment posted successfully");

            setFormData({

                name: "",
                contact_number: "",
                band_id: "",
                role: "",
                experience: "",
                location: "",
                description: "",

            });

            loadRecruitments();

        } catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to post recruitment"

            );

        }

    };

    return (

        <div className="min-h-screen bg-[#0F172A] text-white">

            <Navbar />

            <main className="max-w-4xl mx-auto px-8 py-12">

                <h1 className="text-4xl font-bold mb-2">

                    Create Recruitment

                </h1>

                <p className="text-gray-400 mb-10">

                    Find talented musicians for your band.

                </p>

                <form
                    onSubmit={handleSubmit}
                    className="bg-[#151B2F] p-8 rounded-2xl border border-[#252C45] space-y-6"
                >

                    <input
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
                        value={formData.band_id}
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
                        placeholder="Describe your recruitment..."
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <button
                        type="submit"
                        className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] py-3 rounded-xl font-semibold transition"
                    >
                        Post Recruitment
                    </button>

                </form>
                                <div className="mt-12">

                    <h2 className="text-3xl font-bold mb-6">

                        Active Recruitments

                    </h2>

                    {recruitments.length === 0 ? (

                        <div className="bg-[#151B2F] rounded-2xl p-8 text-center text-gray-400">

                            No recruitment posts found.

                        </div>

                    ) : (

                        <div className="space-y-6">

                            {recruitments.map((recruitment) => (

                                <RecruitmentCard
                                    key={recruitment.id}
                                    recruitment={recruitment}
                                    onDelete={loadRecruitments}
                                />

                            ))}

                        </div>

                    )}

                </div>

            </main>

            <Footer />

        </div>

    );

}

export default Recruitment;