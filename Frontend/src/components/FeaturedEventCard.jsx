function FeaturedEventCard({ event }) {

    return (

        <div className="bg-[#151B2F] rounded-2xl overflow-hidden border border-[#252C45] hover:border-[#7C3AED] hover:-translate-y-2 transition-all duration-300">

            <img
                src={event.image}
                alt={event.title}
                className="w-full h-56 object-cover"
            />

            <div className="p-6">

                <h3 className="text-2xl font-bold text-white">
                    {event.title}
                </h3>

                <p className="text-[#A855F7] mt-3">
                    📍 {event.venue}
                </p>

                <p className="text-gray-400 mt-2">
                    📅 {event.date}
                </p>

                <button
                    className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#9333EA] hover:opacity-90 font-semibold transition"
                >
                    View Event
                </button>

            </div>

        </div>

    );

}

export default FeaturedEventCard;