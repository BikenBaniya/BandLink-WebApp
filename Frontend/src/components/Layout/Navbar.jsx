import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "../../assets/logo.png";

function Navbar() {

    const navigate = useNavigate();
    const location = useLocation();

    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");

    };

    const active = (path) =>
        location.pathname === path
            ? "text-[#A855F7] font-semibold"
            : "text-gray-300 hover:text-[#A855F7] transition";

    return (

        <header className="sticky top-0 z-50 bg-[#0F172A] border-b border-[#1E293B]">

            <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">

                {/* Logo */}

                <Link to="/dashboard">

                    <img
                        src={logo}
                        alt="BandLink"
                        className="h-14 object-contain"
                    />

                </Link>

                {/* Navigation */}

                <nav className="hidden lg:flex items-center gap-10">

                    <Link
                        to="/dashboard"
                        className={active("/dashboard")}
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/bands"
                        className={active("/bands")}
                    >
                        Bands
                    </Link>

                    <Link
                        to="/events"
                        className={active("/events")}
                    >
                        Events
                    </Link>

                    <Link
                        to="/recruitment"
                        className={active("/recruitment")}
                    >
                        Recruitment
                    </Link>

                    <Link
                        to="/my-profile"
                        className={active("/my-profile")}
                    >
                        My Profile
                    </Link>

                </nav>

                {/* Right Side */}

                <div className="flex items-center gap-4">

                    {user?.image ? (

                        <img
                            src={`http://localhost:5000/uploads/${user.image}`}
                            alt="Profile"
                            className="w-11 h-11 rounded-full object-cover border-2 border-[#7C3AED]"
                        />

                    ) : (

                        <div className="w-11 h-11 rounded-full bg-[#7C3AED] flex items-center justify-center text-white font-bold">

                            {user?.name?.charAt(0).toUpperCase()}

                        </div>

                    )}

                    <button
                        onClick={logout}
                        className="bg-[#7C3AED] hover:bg-[#6D28D9] transition px-5 py-2 rounded-xl text-white"
                    >
                        Logout
                    </button>

                </div>

            </div>

        </header>

    );

}

export default Navbar;