
import { useLoaderData, Link } from "react-router-dom";
import { useState } from "react";
import MyCard from "../components/MyCard";
import useAuth from "../hooks/useAuth";
import {
  FaRegFolderOpen,
  FaMapMarkedAlt,
  FaPlus,
  FaGlobeAsia,
  FaCompass,
} from "react-icons/fa";

const MyList = () => {
  const { user } = useAuth();
  const loadedSpot = useLoaderData();
  const [spots, setSpots] = useState(loadedSpot);

  const validSpots = Array.isArray(spots) ? spots : [];
  const useremail = user?.email;

  const userSpots = validSpots.filter(
    (spot) => spot.useremail === useremail
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600">
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-indigo-300/20 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-20">
          <div className="max-w-3xl text-white">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-medium mb-6">
              <FaCompass />
              Your Travel Collection
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-5">
              My Tourist Spots
            </h1>

            <p className="text-purple-100 text-base md:text-lg leading-relaxed max-w-2xl">
              All your shared destinations in one place. Manage your
              contributions and keep your favorite travel discoveries organized.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-4 min-w-32">
                <div className="flex items-center gap-2 text-purple-100 text-sm mb-2">
                  <FaMapMarkedAlt />
                  Total Spots
                </div>
                <p className="text-3xl font-bold">{userSpots.length}</p>
              </div>

              <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-4 min-w-32">
                <div className="flex items-center gap-2 text-purple-100 text-sm mb-2">
                  <FaGlobeAsia />
                  Collection
                </div>
                <p className="text-xl font-bold">My Travel</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12">

        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-9">
          <div>
            <p className="text-purple-600 font-semibold text-sm uppercase tracking-wider mb-2">
              Personal Dashboard
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
              Your Contributions
            </h2>
            <p className="text-gray-500 mt-2">
              Manage the tourist destinations you have shared.
            </p>
          </div>

          <Link
            to="/addSpot"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
          >
            <FaPlus />
            Add New Spot
          </Link>
        </div>

        {/* Tourist Spot Cards */}
        {userSpots.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-gray-500">
                Showing <span className="font-bold text-purple-600">{userSpots.length}</span> destinations
              </p>
              <span className="text-sm text-gray-400">
                Your travel collection
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {userSpots.map((spot) => (
                <MyCard
                  key={spot._id}
                  spot={spot}
                  spots={validSpots}
                  setspots={setSpots}
                />
              ))}
            </div>
          </>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-3xl border border-purple-100 shadow-sm px-6 py-16 md:py-20 text-center">

            <div className="w-24 h-24 mx-auto bg-purple-50 rounded-full flex items-center justify-center mb-6">
              <FaRegFolderOpen className="text-5xl text-purple-400" />
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              Your Collection is Empty
            </h3>

            <p className="text-gray-500 max-w-md mx-auto leading-relaxed mb-8">
              You haven't added any tourist spots yet. Start sharing your
              favorite destinations and build your own travel collection.
            </p>

            <Link
              to="/addSpot"
              className="inline-flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-xl shadow-md transition-all duration-300"
            >
              <FaPlus />
              Add Your First Spot
            </Link>
          </div>
        )}

      </section>

      {/* Bottom Banner */}
      {userSpots.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pb-12">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">
                Discover More Beautiful Places
              </h3>
              <p className="text-purple-100">
                Keep exploring and share more amazing destinations with everyone.
              </p>
            </div>

            <Link
              to="/allTouristsSpot"
              className="shrink-0 px-7 py-3 bg-white text-purple-700 font-bold rounded-xl hover:bg-purple-50 transition-all duration-300"
            >
              Explore Destinations
            </Link>
          </div>
        </section>
      )}

    </div>
  );
};

export default MyList;
