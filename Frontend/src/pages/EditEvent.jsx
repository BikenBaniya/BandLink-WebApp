import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

import {
    getEvent,
    updateEvent,
} from "../service/api";

function EditEvent() {

    const navigate = useNavigate();

    const { id } = useParams();

    const [loading, setLoading] = useState(true);

    const [preview, setPreview] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        event_date: "",
        event_time: "",
        description: "",
        poster: null,
    });

    useEffect(() => {

        loadEvent();

    }, []);

    const loadEvent = async () => {

        try {

            const response = await getEvent(id);

            setFormData({
                title: response.data.title,
             event_date: response.data.event_date
    ? response.data.event_date.split("T")[0]
    : "",
                event_time: response.data.event_time,
                description: response.data.description,
                poster: null,
            });

            if (response.data.poster) {

                setPreview(
                    `${import.meta.env.VITE_API_URL}/uploads/${response.data.poster}`
                );

            }

            setLoading(false);

        } catch (error) {

            toast.error("Failed to load event");

            navigate("/events");

        }

    };

    const handleChange = (e) => {

        if (e.target.name === "poster") {

            const file = e.target.files[0];

            setFormData({
                ...formData,
                poster: file,
            });

            if (file) {

                setPreview(URL.createObjectURL(file));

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

            data.append("title", formData.title);
            data.append("event_date", formData.event_date);
            data.append("event_time", formData.event_time);
            data.append("description", formData.description);

            if (formData.poster) {

                data.append("poster", formData.poster);

            }

            await updateEvent(id, data);

            toast.success("Event updated successfully");

            navigate("/events");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to update event"
            );

        }

    };

    if (loading) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-[#0F172A] text-white">

                Loading...

            </div>

        );

    }

    return (

        <div className="min-h-screen bg-[#0F172A] text-white">

            <div className="max-w-3xl mx-auto py-10 px-6">

                <button
                    onClick={() => navigate("/events")}
                    className="flex items-center gap-2 text-gray-400 hover:text-white mb-8"
                >

                    <ArrowLeft size={20} />

                    Back

                </button>

                <div className="bg-[#18212F] border border-[#2B314A] rounded-2xl p-8">

                    <h1 className="text-3xl font-bold">

                        Edit Event

                    </h1>

                    <p className="text-gray-400 mt-2">

                        Update your event information.

                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 mt-8"
                    >

                        <input
                            type="text"
                            name="title"
                            placeholder="Event Title"
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full bg-[#111827] border border-[#2B314A] rounded-xl px-5 py-4 outline-none focus:border-[#7C3AED]"
                        />

                        <input
                            type="date"
                            name="event_date"
                            value={formData.event_date}
                            onChange={handleChange}
                            className="w-full bg-[#111827] border border-[#2B314A] rounded-xl px-5 py-4 outline-none focus:border-[#7C3AED]"
                        />

                        <input
                            type="time"
                            name="event_time"
                            value={formData.event_time}
                            onChange={handleChange}
                            className="w-full bg-[#111827] border border-[#2B314A] rounded-xl px-5 py-4 outline-none focus:border-[#7C3AED]"
                        />

                        <textarea
                            rows="5"
                            name="description"
                            placeholder="Event Description"
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full bg-[#111827] border border-[#2B314A] rounded-xl px-5 py-4 outline-none focus:border-[#7C3AED]"
                        />

                        <input
                            type="file"
                            name="poster"
                            accept="image/*"
                            onChange={handleChange}
                            className="w-full bg-[#111827] border border-[#2B314A] rounded-xl px-5 py-3"
                        />

                        {preview && (

                            <img
                                src={preview}
                                alt="Preview"
                                className="w-full h-64 object-cover rounded-xl"
                            />

                        )}

                        <button
                            type="submit"
                            className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] rounded-xl py-4 font-semibold transition"
                        >
                            Update Event
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default EditEvent;