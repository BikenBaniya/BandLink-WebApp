import BandCard from "./BandCard";
import bands from "../data/bands";

function FeaturedBands({

  title = "Trending Bands",

  subtitle = "Discover some of Nepal's most talented bands, explore their music, and connect with the artists shaping the local music scene.",

  showLabel = true,

}) {

  return (

    <section className="max-w-7xl mx-auto px-8 py-20">

      <div className="flex items-end justify-between mb-14">

        <div>

          {showLabel && (

            <p className="text-[#7C3AED] uppercase tracking-[4px] text-sm font-semibold">

              Discover Music

            </p>

          )}

          <h2 className="text-4xl font-bold text-white mt-3">

            {title}

          </h2>

          <p className="text-gray-400 mt-3 max-w-2xl">

            {subtitle}

          </p>

        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {bands.map((band) => (

          <BandCard
            key={band.id}
            band={band}
          />

        ))}

      </div>

    </section>

  );

}

export default FeaturedBands;