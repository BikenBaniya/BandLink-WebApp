import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function MyProfile() {

    const user = JSON.parse(localStorage.getItem("user"));

    return (

        <div className="min-h-screen bg-[#0F172A] text-white">

            <Navbar />

            <main className="max-w-5xl mx-auto px-6 py-12">

                <div className="bg-[#18212F] rounded-2xl border border-[#2B314A] p-10">

                    <div className="flex flex-col md:flex-row items-center gap-8">

                        <img
                            src={
                                user?.image
                                    ? `http://localhost:5000/uploads/${user.image}`
                                    : "https://via.placeholder.com/150"
                            }
                            alt="Profile"
                            className="w-40 h-40 rounded-full object-cover border-4 border-[#7C3AED]"
                        />

                        <div className="flex-1">

                            <h1 className="text-4xl font-bold">

                                {user?.name}

                            </h1>

                            <p className="text-gray-400 mt-3">

                                {user?.email}

                            </p>

                            <button
                                className="mt-8 bg-[#7C3AED] hover:bg-[#6D28D9] px-6 py-3 rounded-xl transition"
                            >
                                Edit Profile
                            </button>

                        </div>

                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mt-12">

                        <div>

                            <h3 className="text-gray-400">

                                Full Name

                            </h3>

                            <p className="text-xl mt-2">

                                {user?.name}

                            </p>

                        </div>

                        <div>

                            <h3 className="text-gray-400">

                                Email

                            </h3>

                            <p className="text-xl mt-2">

                                {user?.email}

                            </p>

                        </div>

                        <div>

                            <h3 className="text-gray-400">

                                Instrument

                            </h3>

                            <p className="text-xl mt-2">

                                Not Added

                            </p>

                        </div>

                        <div>

                            <h3 className="text-gray-400">

                                Genre

                            </h3>

                            <p className="text-xl mt-2">

                                Not Added

                            </p>

                        </div>

                        <div>

                            <h3 className="text-gray-400">

                                Location

                            </h3>

                            <p className="text-xl mt-2">

                                Not Added

                            </p>

                        </div>

                        <div>

                            <h3 className="text-gray-400">

                                Bio

                            </h3>

                            <p className="text-xl mt-2">

                                Tell people about yourself...

                            </p>

                        </div>

                    </div>

                </div>

            </main>

            <Footer />

        </div>

    );

}

export default MyProfile;