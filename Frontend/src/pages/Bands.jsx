import { useNavigate } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import FeaturedBands from "../components/FeaturedBands";
import CommunityBands from "../components/CommunityBands";

function Bands() {

    const navigate = useNavigate();

    return (

        <div className="min-h-screen bg-[#0F172A] text-white">

            <Navbar />

            <main className="max-w-7xl mx-auto px-8 py-12">

                <div className="flex items-center justify-between mb-8">

                    <div>

                        <h1 className="text-4xl font-bold">
                            Bands
                        </h1>

                        <p className="text-gray-400 mt-2">
                            Discover and connect with talented bands across Nepal.
                        </p>

                    </div>

                    <button
                        onClick={() => navigate("/create-band")}
                        className="bg-[#7C3AED] hover:bg-[#6D28D9] px-6 py-3 rounded-xl font-semibold transition"
                    >
                        + Create Band
                    </button>

                </div>

                {/* Featured Bands */}
                <FeaturedBands />

                {/* Community Bands */}
                <CommunityBands />

            </main>

            <Footer />

        </div>

    );

}

export default Bands;