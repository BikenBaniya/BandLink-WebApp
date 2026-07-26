import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import EventCard from "../components/EventCard";

import { getEvents } from "../service/api";

function Events() {

    const [events, setEvents] = useState([]);

    useEffect(() => {

        loadEvents();

    }, []);

    const loadEvents = async () => {

        try {

            const response = await getEvents();

            setEvents(response.data);

        } catch (error) {

            toast.error("Failed to load events");

        }

    };

    return (

        <div className="min-h-screen bg-[#0F172A] text-white">

            <Navbar />

            <main className="max-w-7xl mx-auto px-8 py-12">

                <div className="flex items-center justify-between mb-10">

                    <div>

                        <h1 className="text-4xl font-bold">

                            Events

                        </h1>

                        <p className="text-gray-400 mt-2">

                            Discover and manage live music events.

                        </p>

                    </div>

                    <Link
                        to="/create-event"
                        className="bg-[#7C3AED] hover:bg-[#6D28D9] px-6 py-3 rounded-xl font-semibold transition"
                    >

                        + Create Event

                    </Link>

                </div>
                                {events.length === 0 ? (

                    <div className="bg-[#151B2F] rounded-2xl p-8 text-center text-gray-400">

                        No events found.

                    </div>

                ) : (

                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

                        {events.map((event) => (

                            <EventCard
                                key={event.id}
                                event={event}
                                onDelete={loadEvents}
                            />

                        ))}

                    </div>

                )}

            </main>

            <Footer />

        </div>

    );

}

export default Events;