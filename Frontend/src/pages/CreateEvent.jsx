import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import { createEvent } from "../service/api";

function CreateEvent() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        title: "",
        event_date: "",
        event_time: "",
        description: "",
        poster: null,

    });

    const handleChange = (e) => {

        if (e.target.name === "poster") {

            setFormData({

                ...formData,

                poster: e.target.files[0],

            });

        } else {

            setFormData({

                ...formData,

                [e.target.name]: e.target.value,

            });

        }

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        const data = new FormData();

        data.append("title", formData.title);

        data.append("event_date", formData.event_date);

        data.append("event_time", formData.event_time);

        data.append("description", formData.description);

        if (formData.poster) {

            data.append("poster", formData.poster);

        }

        try {

            await createEvent(data);

            toast.success("Event created successfully");

            navigate("/events");

        } catch (error) {

            toast.error(

                error.response?.data?.message ||

                "Failed to create event"

            );

        }

    };

    return (

        <div className="min-h-screen bg-[#0F172A] text-white">

            <Navbar />

            <main className="max-w-4xl mx-auto px-8 py-12">

                <h1 className="text-4xl font-bold mb-2">

                    Create Event

                </h1>

                <p className="text-gray-400 mb-10">

                    Organize your next music event.

                </p>

                <form
                    onSubmit={handleSubmit}
                    className="bg-[#151B2F] p-8 rounded-2xl border border-[#252C45] space-y-6"
                >                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Event Title"
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                        required
                    />

                    <input
                        type="date"
                        name="event_date"
                        value={formData.event_date}
                        onChange={handleChange}
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                        required
                    />

                    <input
                        type="time"
                        name="event_time"
                        value={formData.event_time}
                        onChange={handleChange}
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                        required
                    />

                    <textarea
                        rows="5"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Event Description"
                        className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                    />

                    <div>

                        <label className="block mb-2 text-gray-300">

                            Event Poster

                        </label>

                        <input
                            type="file"
                            name="poster"
                            accept="image/*"
                            onChange={handleChange}
                            className="w-full bg-[#0F172A] border border-[#334155] rounded-xl px-4 py-3"
                        />

                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] py-3 rounded-xl font-semibold transition"
                    >
                        Create Event
                    </button>

                </form>

            </main>

            <Footer />

        </div>

    );

}

export default CreateEvent;