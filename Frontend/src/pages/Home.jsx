import Layout from "../components/Layout";
import HeroSection from "../components/HeroSection";
import FeaturedBands from "../components/FeaturedBands";
import FeaturedEvents from "../components/FeaturedEvents";
import WhyBandLink from "../components/WhyBandLink";
import CallToAction from "../components/CallToAction";

function Home() {
  return (
    <Layout>

      <HeroSection />

      <FeaturedBands />

      <FeaturedEvents />

      <WhyBandLink />

      <CallToAction />

    </Layout>
  );
}

export default Home;