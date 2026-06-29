import { Link } from "react-router-dom";

function CallToAction() {
  return (
    <section className="py-24 bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#5B21B6]">

      <div className="max-w-4xl mx-auto px-8 text-center">

        <h2 className="text-5xl font-bold text-white">
          Ready to Start Your Musical Journey?
        </h2>

        <p className="text-purple-100 text-lg mt-6 leading-8">
          Join BandLink today and connect with talented musicians,
          discover amazing bands, and never miss live music events.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-5 mt-12">

          <Link
            to="/signup"
            className="bg-white text-[#6D28D9] font-semibold px-8 py-4 rounded-xl hover:scale-105 transition duration-300"
          >
            Create Free Account
          </Link>

          <Link
            to="/login"
            className="border border-white text-white font-semibold px-8 py-4 rounded-xl hover:bg-white hover:text-[#6D28D9] transition duration-300"
          >
            Login
          </Link>

        </div>

      </div>

    </section>
  );
}

export default CallToAction;