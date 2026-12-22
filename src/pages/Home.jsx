
import { useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import FirebaseProvider from "../FirebaseProvider/FirebaseProvider";
import Slider from "../components/Slider";
import SpotCard from "../components/SpotCard";
import Accordion from "../components/Accordion";
import VerticalTickerImage from "../components/VerticalTickerImage";
import VerticalTicker from "../components/VerticalTicker";
import {
  FaArrowRight,
  FaCompass,
  FaGlobeAsia,
  FaMapMarkedAlt,
} from "react-icons/fa";

const Home = () => {
  const loadedSpot = useLoaderData();
  const [spots, setSpots] = useState(loadedSpot);

  const validSpots = Array.isArray(spots) ? spots : [];
  const spotsToShow = validSpots.slice(0, 4);

  return (
    <div className="w-full overflow-hidden bg-white">
      {/* Travel Quotes */}
      <div className="px-3 md:px-6 pt-4">
        <VerticalTicker />
      </div>

      {/* Hero Slider */}
      <Slider />

      {/* Popular Destinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-purple-600 font-bold text-sm uppercase tracking-widest mb-3">
              <FaCompass />
              Explore the beauty
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">
              Iconic <span className="text-purple-600">Destinations</span>
            </h2>

            <p className="text-gray-500 mt-4 leading-relaxed">
              Discover incredible places, explore beautiful landscapes, and
              find inspiration for your next unforgettable journey.
            </p>
          </div>

          <Link
            to="/allTouristsSpot"
            className="inline-flex items-center gap-3 text-purple-700 font-bold hover:gap-5 transition-all"
          >
            Explore All Destinations
            <FaArrowRight />
          </Link>
        </div>

        {spotsToShow.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {spotsToShow.map((spot) => (
              <SpotCard
                key={spot._id}
                spot={spot}
                spots={spots}
                setspots={setSpots}
              />
            ))}
          </div>
        ) : (
          <div className="bg-purple-50 rounded-3xl p-12 text-center">
            <FaMapMarkedAlt className="text-5xl text-purple-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800">
              No destinations available yet
            </h3>
            <p className="text-gray-500 mt-2">
              New travel destinations will appear here.
            </p>
          </div>
        )}

        {spotsToShow.length > 0 && (
          <div className="text-center mt-10">
            <Link
              to="/allTouristsSpot"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-bold shadow-lg hover:shadow-xl transition-all"
            >
              Discover More Places
              <FaArrowRight />
            </Link>
          </div>
        )}
      </section>

      {/* Travel Inspiration Banner */}
      <section className="px-4 sm:px-6 lg:px-10 pb-16">
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-indigo-700 via-purple-700 to-purple-600">
          <div className="absolute -right-20 -top-28 w-80 h-80 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -left-20 -bottom-28 w-80 h-80 bg-purple-300/20 rounded-full blur-2xl" />

          <div className="relative z-10 px-7 py-12 md:px-14 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white max-w-2xl text-center md:text-left">
              <span className="text-purple-200 text-sm font-bold uppercase tracking-widest">
                Your next adventure awaits
              </span>

              <h2 className="text-3xl md:text-4xl font-extrabold mt-3">
                The world is waiting to be explored.
              </h2>

              <p className="text-purple-100 mt-4 leading-relaxed">
                Find your next destination, collect beautiful memories, and
                make every journey a story worth sharing.
              </p>
            </div>

            <Link
              to="/allTouristsSpot"
              className="shrink-0 bg-white text-purple-700 px-8 py-4 rounded-full font-bold hover:bg-purple-50 hover:scale-105 transition-all shadow-lg"
            >
              Start Exploring
              <FaArrowRight className="inline ml-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Special Moments */}
      <section className="bg-gray-50 py-16 md:py-20">
        <VerticalTickerImage />
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <Accordion />
        </div>
      </section>

      {/* Existing Firebase component */}
      <FirebaseProvider />
    </div>
  );
};

export default Home;
