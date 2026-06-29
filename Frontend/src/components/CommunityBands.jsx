import { useEffect, useState } from "react";
import { getBands } from "../service/api";
import BandCard from "./BandCard";

function CommunityBands() {

    const [bands, setBands] = useState([]);

    const loadBands = async () => {

        try {

            const response = await getBands();

            setBands(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        loadBands();

    }, []);

    return (

        <section className="max-w-7xl mx-auto px-8 py-20">

            <div className="mb-10">

                <h2 className="text-4xl font-bold text-white">

                    Community Bands

                </h2>

                <p className="text-gray-400 mt-3">

                    Bands created by BandLink users.

                </p>

            </div>

            {

                bands.length === 0 ? (

                    <p className="text-gray-400">

                        No community bands yet.

                    </p>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {

                            bands.map((band) => (

                                <BandCard
                                    key={band.id}
                                    band={band}
                                    refreshBands={loadBands}
                                />

                            ))

                        }

                    </div>

                )

            }

        </section>

    );

}

export default CommunityBands;