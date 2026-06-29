import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="bg-[#1A1F36] rounded-2xl overflow-hidden border border-[#2B314A] transition-all duration-300 hover:-translate-y-2 hover:border-[#7C3AED] hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]">

      {/* Event Poster */}
      <div className="overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-72 object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>

      {/* Event Details */}
      <div className="p-6">

        <h3 className="text-white text-xl font-bold">
          {event.title}
        </h3>

        <p className="text-gray-400 mt-3">
          {event.venue}
        </p>

        <p className="text-[#A855F7] font-medium mt-1">
          {event.date}
        </p>

        <Link
          to="/login"
          className="mt-6 w-full block text-center bg-[#7C3AED] hover:bg-[#6D28D9] text-white py-3 rounded-xl font-semibold transition"
        >
          Book Ticket
        </Link>

      </div>

    </div>
  );
}

export default EventCard;