import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getRecruitments } from "../../service/api";

function RecentRecruitments() {

    const [recruitments, setRecruitments] = useState([]);

    useEffect(() => {

        loadRecruitments();

    }, []);

    const loadRecruitments = async () => {

        try {

            const response = await getRecruitments();

            setRecruitments(response.data.slice(0, 3));

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <section className="mt-14">

            <div className="flex items-center justify-between mb-6">

                <div>

                    <h2 className="text-3xl font-bold text-white">

                        Recent Recruitment

                    </h2>

                    <p className="text-gray-400 mt-2">

                        Find musicians looking for band members.

                    </p>

                </div>

                <Link
                    to="/recruitment"
                    className="text-[#A855F7] hover:text-white transition"
                >

                    View All

                </Link>

            </div>

               {recruitments.length === 0 ? (

                <div className="bg-[#18212F] border border-[#2B314A] rounded-2xl p-8 text-center text-gray-400">

                    No recruitment posts found.

                </div>

            ) : (

                <div className="space-y-6">

                    {recruitments.map((recruitment) => (

                        <div
                            key={recruitment.id}
                            className="bg-[#18212F] border border-[#2B314A] rounded-2xl p-8"
                        >

                            <h3 className="text-xl font-semibold text-white">

                                {recruitment.role}

                            </h3>

                            <p className="text-gray-400 mt-3">

                                {recruitment.description}

                            </p>

                            <div className="flex flex-wrap gap-3 mt-5">

                                <span className="bg-[#7C3AED]/20 text-[#C084FC] px-4 py-2 rounded-lg text-sm">

                                    {recruitment.location}

                                </span>

                                <span className="bg-[#7C3AED]/20 text-[#C084FC] px-4 py-2 rounded-lg text-sm">

                                    {recruitment.experience}

                                </span>

                                <span className="bg-[#7C3AED]/20 text-[#C084FC] px-4 py-2 rounded-lg text-sm">

                                    {recruitment.name}

                                </span>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </section>

    );

}

export default RecentRecruitments;         