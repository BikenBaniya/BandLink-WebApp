import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="w-full bg-[#0F172A] border-b border-[#1E293B] sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 h-20">

        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="BandLink"
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Center Navigation */}
        <div className="hidden md:flex items-center gap-10">

          <Link className="text-gray-300 hover:text-white transition" to="/">
            Home
          </Link>

          <Link className="text-gray-300 hover:text-white transition" to="/bands">
            Bands
          </Link>

          <Link className="text-gray-300 hover:text-white transition" to="/events">
            Events
          </Link>

          <Link className="text-gray-300 hover:text-white transition" to="/musicians">
            Musicians
          </Link>

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          <Link
            to="/login"
            className="text-gray-300 hover:text-white transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-5 py-2 rounded-xl font-medium transition"
          >
            Signup
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;