import { Link } from "react-router-dom";
import { deleteBand } from "../service/api";
import toast from "react-hot-toast";

function BandCard({ band, refreshBands }) {

    const image = band.cover_image
        ? `http://localhost:5000/uploads/${band.cover_image}`
        : band.image;

    const name = band.band_name || band.name;

    const user = JSON.parse(localStorage.getItem("user"));

    // Fix number/string comparison
    const isOwner =
        user &&
        Number(band.created_by) === Number(user.id);

    const handleDelete = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this band?"
        );

        if (!confirmDelete) return;

        try {

            await deleteBand(band.id);

            toast.success("Band deleted successfully");

            if (refreshBands) {
                refreshBands();
            }

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to delete band"
            );

        }

    };

    return (

        <div className="bg-[#151B2F] rounded-2xl overflow-hidden border border-[#252C45] hover:border-[#7C3AED] hover:-translate-y-2 transition-all duration-300">

            <img
                src={image}
                alt={name}
                className="w-full h-52 object-cover"
            />

            <div className="p-6">

                <h3 className="text-xl font-bold text-white">
                    {name}
                </h3>

                <p className="text-[#7C3AED] mt-2">
                    {band.genre}
                </p>

                <p className="text-gray-400 mt-1">
                    📍 {band.location}
                </p>

                <p className="text-gray-500 mt-3 line-clamp-3">
                    {band.bio}
                </p>

                <button
                    className="mt-6 w-full py-3 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] transition font-semibold"
                >
                    View Profile
                </button>

                {isOwner && (

                    <div className="grid grid-cols-2 gap-3 mt-3">

                        <Link
                            to={`/edit-band/${band.id}`}
                            className="text-center py-3 rounded-xl bg-yellow-500 hover:bg-yellow-600 text-black font-semibold transition"
                        >
                            Edit
                        </Link>

                        <button
                            onClick={handleDelete}
                            className="py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold transition"
                        >
                            Delete
                        </button>

                    </div>

                )}

            </div>

        </div>

    );

}

export default BandCard;