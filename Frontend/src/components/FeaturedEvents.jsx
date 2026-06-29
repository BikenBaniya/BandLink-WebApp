import EventCard from "./EventCard";
import events from "../data/events";

function FeaturedEvents() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      {/* Heading */}
      <div className="mb-14">

        <p className="text-[#7C3AED] uppercase tracking-[4px] text-sm font-semibold">
          Live Music
        </p>

        <h2 className="text-4xl font-bold text-white mt-3">
          Upcoming Events
        </h2>

        <p className="text-gray-400 mt-3 max-w-2xl">
          Discover concerts, festivals and live performances happening across
          Nepal. Find your next unforgettable musical experience.
        </p>

      </div>

      {/* Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
          />
        ))}

      </div>

    </section>
  );
}

export default FeaturedEvents;