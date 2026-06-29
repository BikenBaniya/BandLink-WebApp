function WhyBandLink() {
  const features = [
    {
      title: "Discover Bands",
      description:
        "Explore bands across Nepal, follow their journey and discover new music.",
    },
    {
      title: "Join Live Events",
      description:
        "Find concerts, festivals and live performances happening near you.",
    },
    {
      title: "Build Your Network",
      description:
        "Connect with musicians, collaborate on projects and grow your musical career.",
    },
  ];

  return (
    <section className="bg-[#111827] py-24">

      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">

          <p className="uppercase tracking-[4px] text-[#7C3AED] text-sm font-semibold">
            Why BandLink
          </p>

          <h2 className="text-4xl font-bold text-white mt-4">
            Everything You Need In One Place
          </h2>

          <p className="text-gray-400 mt-5 leading-8">
            BandLink brings bands, musicians and live events together,
            making it easier to collaborate, perform and grow your music
            career from a single platform.
          </p>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {features.map((feature, index) => (

            <div
              key={index}
              className="bg-[#1A1F36] border border-[#2B314A] rounded-2xl p-8 transition-all duration-300 hover:border-[#7C3AED] hover:-translate-y-2"
            >

              <div className="w-14 h-14 rounded-xl bg-[#7C3AED]/15 flex items-center justify-center mb-6">

                <div className="w-6 h-6 rounded-full bg-[#7C3AED]"></div>

              </div>

              <h3 className="text-white text-2xl font-semibold">
                {feature.title}
              </h3>

              <p className="text-gray-400 leading-7 mt-4">
                {feature.description}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyBandLink;