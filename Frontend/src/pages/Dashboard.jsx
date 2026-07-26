import WelcomeCard from "../components/dashboard/WelcomeCard";
import QuickActions from "../components/dashboard/QuickActions";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import RecentRecruitments from "../components/dashboard/RecentRecruitments";
function Dashboard() {

    const user = JSON.parse(localStorage.getItem("user"));

    return (

        <div className="min-h-screen bg-[#0F172A]">

            <Navbar />

            <main className="max-w-7xl mx-auto px-6 py-10">

                {/* Hero */}

                <WelcomeCard user={user} />

                {/* Stats */}

                <div className="grid md:grid-cols-3 gap-6 mt-8">

                    <div className="bg-[#18212F] border border-[#2B314A] rounded-2xl p-6">

                        <h3 className="text-gray-400 text-sm">

                            My Band

                        </h3>

                        <h2 className="text-white text-2xl font-bold mt-3">

                            No Band

                        </h2>

                        <p className="text-gray-500 mt-2">

                            Create your first band.

                        </p>

                    </div>

                    <div className="bg-[#18212F] border border-[#2B314A] rounded-2xl p-6">

                        <h3 className="text-gray-400 text-sm">

                            Active Events

                        </h3>

                        <h2 className="text-white text-2xl font-bold mt-3">

                            0

                        </h2>

                        <p className="text-gray-500 mt-2">

                            No upcoming events.

                        </p>

                    </div>

                    <div className="bg-[#18212F] border border-[#2B314A] rounded-2xl p-6">

                        <h3 className="text-gray-400 text-sm">

                            Recruitment

                        </h3>

                        <h2 className="text-white text-2xl font-bold mt-3">

                            0

                        </h2>

                        <p className="text-gray-500 mt-2">

                            No active recruitment.

                        </p>

                    </div>

                </div>

                {/* Quick Actions */}

                <section className="mt-12">

                    <div className="flex items-center justify-between mb-6">

                        <div>

                            <h2 className="text-3xl font-bold text-white">

                                Quick Actions

                            </h2>

                            <p className="text-gray-400 mt-2">

                                Manage your band and community.

                            </p>

                        </div>

                    </div>

                    <QuickActions />
                    {/* Recent Recruitment */}


<RecentRecruitments />

{/* Browse */}

<section className="mt-14">

    <h2 className="text-3xl font-bold text-white mb-6">

        Browse Community

    </h2>

    <div className="grid md:grid-cols-3 gap-6">

        <button className="bg-[#18212F] border border-[#2B314A] rounded-2xl p-8 hover:border-[#7C3AED] transition">

            <h3 className="text-xl font-semibold text-white">

                Bands

            </h3>

            <p className="text-gray-400 mt-3">

                Discover bands across Nepal.

            </p>

        </button>

        <button className="bg-[#18212F] border border-[#2B314A] rounded-2xl p-8 hover:border-[#7C3AED] transition">

            <h3 className="text-xl font-semibold text-white">

                Events

            </h3>

            <p className="text-gray-400 mt-3">

                Explore upcoming live events.

            </p>

        </button>

        <button className="bg-[#18212F] border border-[#2B314A] rounded-2xl p-8 hover:border-[#7C3AED] transition">

            <h3 className="text-xl font-semibold text-white">

                Musicians

            </h3>

            <p className="text-gray-400 mt-3">

                Connect with talented musicians.

            </p>

        </button>

    </div>

</section>

                </section>

            </main>

            <Footer />

        </div>

    );

}

export default Dashboard;