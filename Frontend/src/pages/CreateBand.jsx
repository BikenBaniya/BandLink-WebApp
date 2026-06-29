import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { createBand } from "../service/api";

function CreateBand() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        band_name: "",
        genre: "",
        location: "",
        bio: "",
        cover_image: null,
    });

    const [preview, setPreview] = useState(null);

    const handleChange = (e) => {

        if (e.target.name === "cover_image") {

            const file = e.target.files[0];

            setFormData({
                ...formData,
                cover_image: file,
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

        if (
            !formData.band_name ||
            !formData.genre ||
            !formData.location ||
            !formData.bio ||
            !formData.cover_image
        ) {

            toast.error("Please fill all fields");

            return;

        }

        try {

            const data = new FormData();

            data.append("band_name", formData.band_name);
            data.append("genre", formData.genre);
            data.append("location", formData.location);
            data.append("bio", formData.bio);
            data.append("cover_image", formData.cover_image);

            const response = await createBand(data);

            toast.success(response.data.message);

            navigate("/bands");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to create band"
            );

        }

    };
        return (

        <div className="min-h-screen bg-[#0F172A] text-white">

            <div className="max-w-3xl mx-auto py-10 px-6">

                <button
                    onClick={() => navigate("/bands")}
                    className="flex items-center gap-2 text-gray-400 hover:text-white mb-8"
                >
                    <ArrowLeft size={20} />
                    Back to Bands
                </button>

                <div className="bg-[#18212F] border border-[#2B314A] rounded-2xl p-8">

                    <h1 className="text-3xl font-bold">
                        Create Band
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Create your band's profile.
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 mt-8"
                    >

                        <input
                            type="text"
                            name="band_name"
                            placeholder="Band Name"
                            value={formData.band_name}
                            onChange={handleChange}
                            className="w-full bg-[#111827] border border-[#2B314A] rounded-xl px-5 py-4 outline-none focus:border-[#7C3AED]"
                        />

                        <input
                            type="text"
                            name="genre"
                            placeholder="Genre"
                            value={formData.genre}
                            onChange={handleChange}
                            className="w-full bg-[#111827] border border-[#2B314A] rounded-xl px-5 py-4 outline-none focus:border-[#7C3AED]"
                        />

                        <input
                            type="text"
                            name="location"
                            placeholder="Location"
                            value={formData.location}
                            onChange={handleChange}
                            className="w-full bg-[#111827] border border-[#2B314A] rounded-xl px-5 py-4 outline-none focus:border-[#7C3AED]"
                        />

                        <textarea
                            rows="5"
                            name="bio"
                            placeholder="Band Bio"
                            value={formData.bio}
                            onChange={handleChange}
                            className="w-full bg-[#111827] border border-[#2B314A] rounded-xl px-5 py-4 outline-none focus:border-[#7C3AED]"
                        />

                        <div>

                            <label className="block text-gray-300 mb-2">
                                Band Cover Image
                            </label>

                            <input
                                type="file"
                                name="cover_image"
                                accept="image/*"
                                onChange={handleChange}
                                className="w-full bg-[#111827] border border-[#2B314A] rounded-xl px-5 py-3"
                            />

                        </div>

                        {preview && (

                            <img
                                src={preview}
                                alt="Preview"
                                className="w-full h-64 object-cover rounded-xl border border-[#2B314A]"
                            />

                        )}

                        <button
                            type="submit"
                            className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] rounded-xl py-4 font-semibold transition"
                        >
                            Create Band
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default CreateBand;