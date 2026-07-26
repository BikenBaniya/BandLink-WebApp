import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { deleteEvent } from "../service/api";

function EventCard({
    event,
    onDelete,
    showActions = true,
}) {

    // Prevent white screen if event is undefined
    if (!event) {

        return null;

    }

    const image = event.poster
        ? `${import.meta.env.VITE_API_URL}/uploads/${event.poster}`
        : null;

    const handleDelete = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this event?"
        );

        if (!confirmDelete) return;

        try {

            await deleteEvent(event.id);

            toast.success("Event deleted successfully");

            if (onDelete) {

                onDelete();

            }

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to delete event"
            );

        }

    };

    return (

        <div className="bg-[#151B2F] rounded-2xl overflow-hidden border border-[#252C45] hover:border-[#7C3AED] hover:-translate-y-2 transition-all duration-300">

            {image ? (

                <img
                    src={image}
                    alt={event.title}
                    className="w-full h-52 object-cover"
                />

            ) : (

                <div className="w-full h-52 bg-[#1E293B] flex items-center justify-center text-gray-500">

                    No Poster

                </div>

            )}

            <div className="p-6">

                <h3 className="text-xl font-bold text-white">
                    {event.title}
                </h3>

                <p className="text-[#7C3AED] mt-2">
                    📅 {event.event_date}
                </p>
button
                <p className="text-gray-400 mt-1">
                    🕒 {event.event_time}
                </p>

                <p className="text-gray-500 mt-3 line-clamp-3">
                    {event.description}
                </p>

                <button
                    className="mt-6 w-full py-3 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] transition font-semibold"
                >
                    View Event
                </button>
{showActions && (

    <div className="grid grid-cols-2 gap-3 mt-3">

        <Link
            to={`/edit-event/${event.id}`}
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

export default EventCard;