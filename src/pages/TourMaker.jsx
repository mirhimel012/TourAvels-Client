
import React, { useState, useEffect, useContext } from "react";
import TourForm from "../components/TourForm";
import TourList from "../components/TourList";
import BudgetCalculator from "../components/BudgetCalculator";
import HotelSuggestions from "../components/HotelSuggestions";
import { AuthContext } from "../FirebaseProvider/FirebaseProvider";
import destinationsData from "../data/bangladeshDestinations.json";
import TourSpinner from "../components/TourSpinner";

const API_URL = "https://tour-avels-server.vercel.app";

const TourMaker = () => {
  const [tours, setTours] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState("");
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState("");
  const { user } = useContext(AuthContext);

  // Fetch user tours
  useEffect(() => {
    if (!user?.email) {
      setTours([]);
      setLoading(false);
      return;
    }

    const fetchTours = async () => {
      setLoading(true);

      try {
        const res = await fetch(
          `${API_URL}/tourPlans?email=${encodeURIComponent(user.email)}`
        );

        if (!res.ok) throw new Error("Failed to fetch tours");

        const data = await res.json();
        setTours(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching tours:", err);
        showNotification("Unable to load your tours. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, [user?.email]);

  // Notification
  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(""), 3000);
  };

  // Add tour
  const handleAddTour = async (newTour) => {
    if (!user) {
      showNotification("Please login first!");
      return;
    }

    const tourWithUser = {
      ...newTour,
      uid: user.uid,
      userEmail: user.email,
    };

    try {
      const res = await fetch(`${API_URL}/tourPlans`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tourWithUser),
      });

      if (!res.ok) throw new Error("Failed to save tour");

      const savedTour = await res.json();

      setTours((prev) => [...prev, savedTour]);
      showNotification("Your new adventure has been saved!");
    } catch (err) {
      console.error("Error saving tour:", err);
      showNotification("Could not save your tour. Try again.");
    }
  };

  // Delete tour
  const handleDeleteTour = async (id) => {
    try {
      const res = await fetch(`${API_URL}/tourPlans/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete tour");

      setTours((prev) => prev.filter((tour) => tour._id !== id));
      showNotification("Tour deleted successfully!");
    } catch (err) {
      console.error("Error deleting tour:", err);
      showNotification("Could not delete this tour.");
    }
  };

  const destinations = Object.keys(destinationsData);

  return (
    <div className="min-h-screen bg-base-200">

      {/* Notification */}
      {notification && (
        <div className="toast toast-top toast-end z-50">
          <div className="alert alert-info shadow-lg">
            <span>{notification}</span>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-secondary to-accent text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full border-[40px] border-white" />
          <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full border-[50px] border-white" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-2 rounded-full bg-white/20 text-sm font-semibold mb-5">
              ✈️ YOUR PERSONAL TRAVEL PLANNER
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5">
              Your Next Adventure
              <br />
              Starts Here.
            </h1>

            <p className="text-white/90 text-lg md:text-xl max-w-2xl mb-8">
              Discover beautiful destinations, organize your trips, explore
              hotels, and manage your travel budget — all in one place.
            </p>

            <a
              href="#plan-tour"
              className="btn btn-lg bg-white text-primary hover:bg-base-200 border-none rounded-full px-8"
            >
              Start Planning <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-12">

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          <div className="card bg-base-100 shadow-md border border-base-300">
            <div className="card-body flex-row items-center gap-4">
              <div className="text-3xl bg-primary/10 p-4 rounded-2xl">🧳</div>
              <div>
                <p className="text-sm text-base-content/60">My Adventures</p>
                <h2 className="text-3xl font-bold">{tours.length}</h2>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-md border border-base-300">
            <div className="card-body flex-row items-center gap-4">
              <div className="text-3xl bg-secondary/10 p-4 rounded-2xl">📍</div>
              <div>
                <p className="text-sm text-base-content/60">Destinations</p>
                <h2 className="text-3xl font-bold">{destinations.length}</h2>
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-md border border-base-300">
            <div className="card-body flex-row items-center gap-4">
              <div className="text-3xl bg-accent/10 p-4 rounded-2xl">🌍</div>
              <div>
                <p className="text-sm text-base-content/60">Current Selection</p>
                <h2 className="text-xl font-bold truncate">
                  {selectedDestination || "Not selected"}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Destination Spinner */}
        <section className="mb-12">
          <div className="mb-5">
            <h2 className="text-2xl md:text-3xl font-bold">
              Find Your Next Destination
            </h2>
            <p className="text-base-content/60 mt-2">
              Discover somewhere new and make your next trip memorable.
            </p>
          </div>

          <div className="card bg-base-100 shadow-md border border-base-300 p-4 md:p-6">
            <TourSpinner onSelectDestination={setSelectedDestination} />
          </div>
        </section>

        {/* Quick Destination Selection */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-2">
            Explore Bangladesh 🇧🇩
          </h2>
          <p className="text-base-content/60 mb-5">
            Choose a destination to explore its hotel suggestions.
          </p>

          <div className="flex flex-wrap gap-3">
            {destinations.map((destination) => (
              <button
                key={destination}
                onClick={() => setSelectedDestination(destination)}
                className={`btn rounded-full ${
                  selectedDestination === destination
                    ? "btn-primary"
                    : "btn-outline"
                }`}
              >
                📍 {destination}
              </button>
            ))}
          </div>
        </section>

        {/* Tour Form */}
        <section id="plan-tour" className="mb-12 scroll-mt-24">
          <div className="mb-5">
            <h2 className="text-2xl md:text-3xl font-bold">
              Create Your Travel Plan
            </h2>
            <p className="text-base-content/60 mt-2">
              Add your destination, travel details, and create your next
              adventure.
            </p>
          </div>

          <div className="card bg-base-100 shadow-md border border-base-300 p-4 md:p-8">
            <TourForm
              onAddTour={handleAddTour}
              setSelectedDestination={setSelectedDestination}
            />
          </div>
        </section>

        {/* Hotel Suggestions */}
        {selectedDestination && (
          <section className="mb-12">
            <div className="mb-5">
              <h2 className="text-2xl md:text-3xl font-bold">
                Stay in {selectedDestination}
              </h2>
              <p className="text-base-content/60 mt-2">
                Explore available hotel suggestions for your destination.
              </p>
            </div>

            <div className="card bg-base-100 shadow-md border border-base-300 p-4 md:p-6">
              <HotelSuggestions
                destination={selectedDestination}
                hotels={destinationsData[selectedDestination]?.hotels || []}
              />
            </div>
          </section>
        )}

        {/* My Tours */}
        <section className="mb-12">
          <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">
                My Travel Adventures
              </h2>
              <p className="text-base-content/60 mt-2">
                All your saved travel plans in one place.
              </p>
            </div>

            <span className="badge badge-primary badge-lg">
              {tours.length} {tours.length === 1 ? "Trip" : "Trips"}
            </span>
          </div>

          <div className="card bg-base-100 shadow-md border border-base-300 p-4 md:p-6">
            {loading ? (
              <div className="flex flex-col items-center py-12 gap-3">
                <span className="loading loading-spinner loading-lg text-primary" />
                <p className="text-base-content/60">
                  Loading your adventures...
                </p>
              </div>
            ) : (
              <TourList tours={tours} onDeleteTour={handleDeleteTour} />
            )}
          </div>
        </section>

        {/* Budget Calculator */}
        <section className="mb-8">
          <div className="mb-5">
            <h2 className="text-2xl md:text-3xl font-bold">
              Plan Your Travel Budget
            </h2>
            <p className="text-base-content/60 mt-2">
              Estimate your expenses and make smarter travel decisions.
            </p>
          </div>

          <div className="card bg-base-100 shadow-md border border-base-300 p-4 md:p-8">
            <BudgetCalculator />
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="rounded-3xl bg-gradient-to-r from-primary to-secondary text-white p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            The World Is Waiting for You!
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-6">
            Every great journey begins with a simple plan. Start exploring,
            create memories, and make every trip unforgettable.
          </p>
          <a
            href="#plan-tour"
            className="btn bg-white text-primary border-none hover:bg-base-200 rounded-full px-8"
          >
            Plan My Next Trip
          </a>
        </section>

      </main>
    </div>
  );
};

export default TourMaker;
