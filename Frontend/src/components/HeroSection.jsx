import { Link } from "react-router-dom";
import guitar from "../assets/guitar.png";

function HeroSection() {

  return (

    <section className="bg-[#0F172A]">

      <div className="max-w-7xl mx-auto px-8 py-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <div>

            <p className="text-[#7C3AED] uppercase tracking-[4px] font-semibold mb-5">
              Nepal's Music Community
            </p>

            <h1 className="text-6xl font-bold text-white leading-tight">
              Build Your Band.
              <br />
              Play More Shows.
            </h1>

            <p className="text-gray-400 text-lg mt-8 leading-8">

              Connect with talented musicians, discover
              bands, perform live events and grow your
              musical journey with BandLink.

            </p>

            <div className="flex gap-5 mt-10">

              <Link
                to="/login"
                className="bg-[#7C3AED] px-7 py-4 rounded-xl hover:bg-[#6D28D9] transition text-white font-semibold"
              >
                Explore Bands
              </Link>

              <Link
                to="/login"
                className="border border-[#334155] px-7 py-4 rounded-xl hover:border-[#7C3AED] hover:text-white transition text-gray-300 font-semibold"
              >
                Upcoming Events
              </Link>

            </div>

          </div>

          {/* Right */}

          <div className="flex justify-center">

            <img
              src={guitar}
              alt="Guitar"
              className="w-[650px]"
            />

          </div>

        </div>

      </div>

    </section>

  );

}

export default HeroSection;