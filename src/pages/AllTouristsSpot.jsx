
import { useLoaderData } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import SpotCard from "../components/SpotCard";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaGlobeAsia,
  FaCompass,
  FaSortAmountDown,
  FaTimes,
} from "react-icons/fa";
import "animate.css";

// Animated Counter
const AnimatedCount = ({ count }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let start = 0;
    if (count === 0) {
      setCurrent(0);
      return;
    }

    const duration = 1500;
    const increment = Math.max(1, Math.ceil(count / 60));
    const stepTime = duration / Math.ceil(count / increment);

    const timer = setInterval(() => {
      start = Math.min(start + increment, count);
      setCurrent(start);

      if (start >= count) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [count]);

  return (
    <span className="text-4xl md:text-5xl font-extrabold">
      {current}
    </span>
  );
};

const AllTouristsSpot = () => {
  const loadedSpot = useLoaderData();
  const [spots, setSpots] = useState(
    Array.isArray(loadedSpot) ? loadedSpot : []
  );

  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("All Countries");
  const [sortBy, setSortBy] = useState("default");

  // Get unique countries
  const countries = useMemo(() => {
    return [
      "All Countries",
      ...new Set(spots.map((spot) => spot.country).filter(Boolean)),
    ];
  }, [spots]);

  // Search, filter and sort
  const filteredSpots = useMemo(() => {
    let result = [...spots];

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((spot) =>
        [
          spot.name,
          spot.country,
          spot.location,
          spot.message,
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query))
      );
    }

    if (selectedCountry !== "All Countries") {
      result = result.filter(
        (spot) => spot.country === selectedCountry
      );
    }

    if (sortBy === "name") {
      result.sort((a, b) =>
        (a.name || "").localeCompare(b.name || "")
      );
    }

    if (sortBy === "cost-low") {
      result.sort(
        (a, b) =>
          (Number(String(a.cost).replace(/[^0-9.]/g, "")) || 0) -
          (Number(String(b.cost).replace(/[^0-9.]/g, "")) || 0)
      );
    }

    if (sortBy === "cost-high") {
      result.sort(
        (a, b) =>
          (Number(String(b.cost).replace(/[^0-9.]/g, "")) || 0) -
          (Number(String(a.cost).replace(/[^0-9.]/g, "")) || 0)
      );
    }

    return result;
  }, [spots, search, selectedCountry, sortBy]);

  return (
    <div className="min-h-screen bg-base-200">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-secondary to-accent text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -right-20 w-80 h-80 border-[40px] border-white rounded-full" />
          <div className="absolute -bottom-32 -left-20 w-96 h-96 border-[50px] border-white rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/20 border border-white/20 text-sm font-semibold mb-6 animate__animated animate__fadeInDown">
            <FaGlobeAsia />
            EXPLORE THE WORLD WITH TOURAVELS
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 animate__animated animate__fadeInUp">
            Discover Amazing
            <br />
            <span className="text-yellow-300">Tourist Destinations</span>
          </h1>

          <p className="max-w-2xl mx-auto text-white/85 text-lg md:text-xl leading-relaxed mb-9">
            Explore breathtaking places, discover hidden gems, and find
            inspiration for your next unforgettable journey.
          </p>

          <a
            href="#explore-spots"
            className="btn bg-white text-primary hover:bg-base-200 border-none rounded-full px-9"
          >
            <FaCompass /> Explore Destinations
          </a>

          {/* Counter */}
          <div className="mt-12 inline-flex flex-col items-center bg-white/15 backdrop-blur-md border border-white/20 rounded-3xl px-10 py-6">
            <AnimatedCount count={spots.length} />
            <span className="text-sm md:text-base text-white/80 mt-1">
              Amazing Tourist Spots
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main
        id="explore-spots"
        className="max-w-7xl mx-auto px-5 md:px-8 py-14 scroll-mt-20"
      >

        {/* Heading */}
        <div className="text-center mb-10">
          <span className="text-primary font-semibold tracking-widest text-sm uppercase">
            Your Next Adventure
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold mt-3">
            Explore All Destinations
          </h2>

          <p className="text-base-content/60 mt-3 max-w-xl mx-auto">
            Find your perfect destination using search, country filters,
            and sorting options.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-base-100 rounded-3xl shadow-lg border border-base-300 p-5 md:p-7 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Search */}
            <div className="md:col-span-1">
              <label className="label font-semibold">
                Search Destinations
              </label>

              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, country, location..."
                  className="input input-bordered w-full pl-11 rounded-xl"
                />
              </div>
            </div>

            {/* Country Filter */}
            <div>
              <label className="label font-semibold">
                Filter by Country
              </label>

              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="select select-bordered w-full rounded-xl"
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            {/* Sorting */}
            <div>
              <label className="label font-semibold">
                Sort Destinations
              </label>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="select select-bordered w-full rounded-xl"
              >
                <option value="default">Default Order</option>
                <option value="name">Name: A to Z</option>
                <option value="cost-low">Cost: Low to High</option>
                <option value="cost-high">Cost: High to Low</option>
              </select>
            </div>
          </div>

          {/* Filter Summary */}
          <div className="flex flex-wrap justify-between items-center gap-3 mt-6 pt-5 border-t border-base-300">
            <p className="text-sm text-base-content/60">
              Showing{" "}
              <span className="font-bold text-primary">
                {filteredSpots.length}
              </span>{" "}
              of {spots.length} destinations
            </p>

            {(search || selectedCountry !== "All Countries" || sortBy !== "default") && (
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCountry("All Countries");
                  setSortBy("default");
                }}
                className="btn btn-sm btn-ghost text-primary"
              >
                <FaTimes /> Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Tourist Spots Grid */}
        {filteredSpots.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredSpots.map((spot) => (
              <div
                key={spot._id}
                className="animate__animated animate__fadeInUp"
              >
                <SpotCard
                  spot={spot}
                  spots={spots}
                  setspots={setSpots}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center bg-base-100 rounded-3xl shadow-md border border-base-300 p-10 md:p-16">
            <div className="text-6xl mb-5">🔍</div>

            <h3 className="text-2xl font-bold mb-3">
              No Destinations Found
            </h3>

            <p className="text-base-content/60 mb-6">
              We couldn't find any destinations matching your search.
              Try another keyword or clear your filters.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedCountry("All Countries");
                setSortBy("default");
              }}
              className="btn btn-primary rounded-full px-8"
            >
              Show All Destinations
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <section className="mt-16 bg-gradient-to-r from-primary to-secondary rounded-3xl p-8 md:p-12 text-center text-white">
          <div className="text-4xl mb-4">✈️</div>

          <h2 className="text-2xl md:text-4xl font-extrabold mb-4">
            Your Next Journey Starts Here
          </h2>

          <p className="max-w-xl mx-auto text-white/80 leading-7 mb-7">
            Discover incredible places, plan your adventures, and make
            memories that last a lifetime.
          </p>

          <a
            href="#explore-spots"
            className="btn bg-white text-primary hover:bg-base-200 border-none rounded-full px-8"
          >
            Explore Now
          </a>
        </section>

      </main>
    </div>
  );
};

export default AllTouristsSpot;
