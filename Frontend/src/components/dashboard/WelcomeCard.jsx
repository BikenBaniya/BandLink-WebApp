import { Music2, Users, CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";

function WelcomeCard({ user }) {

    const navigate = useNavigate();

    return (

        <div className="bg-gradient-to-r from-[#7C3AED] via-[#6D28D9] to-[#4338CA] rounded-3xl p-10">

            <div className="grid lg:grid-cols-2 gap-10 items-center">

                {/* Left */}

                <div>

                    <p className="uppercase tracking-widest text-sm text-purple-200">

                        Welcome Back

                    </p>

                    <h1 className="text-5xl font-bold text-white mt-3">

                        {user?.name}

                    </h1>

                    <p className="text-purple-100 mt-5 text-lg leading-8">

                        Build your band, recruit talented musicians,
                        create events and grow your music community
                        with BandLink.

                    </p>

                    <div className="flex flex-wrap gap-4 mt-8">

                        <button
                            onClick={() => navigate("/create-band")}
                            className="bg-white text-[#6D28D9] px-7 py-3 rounded-xl font-semibold hover:scale-105 transition"
                        >
                            Create Band
                        </button>

                        <button
                            onClick={() => navigate("/recruit-member")}
                            className="border border-white px-7 py-3 rounded-xl text-white hover:bg-white hover:text-[#6D28D9] transition"
                        >
                            Recruit Members
                        </button>

                    </div>

                </div>

                {/* Right */}

                <div className="grid grid-cols-3 gap-5">

                    <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">

                        <Music2
                            size={34}
                            className="mx-auto text-white"
                        />

                        <h2 className="text-3xl font-bold text-white mt-4">

                            0

                        </h2>

                        <p className="text-purple-100 mt-2">

                            Bands

                        </p>

                    </div>

                    <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">

                        <CalendarDays
                            size={34}
                            className="mx-auto text-white"
                        />

                        <h2 className="text-3xl font-bold text-white mt-4">

                            0

                        </h2>

                        <p className="text-purple-100 mt-2">

                            Events

                        </p>

                    </div>

                    <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center">

                        <Users
                            size={34}
                            className="mx-auto text-white"
                        />

                        <h2 className="text-3xl font-bold text-white mt-4">

                            0

                        </h2>

                        <p className="text-purple-100 mt-2">

                            Members

                        </p>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default WelcomeCard;