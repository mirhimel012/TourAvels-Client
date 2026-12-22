
import { useLoaderData, useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaDollarSign,
  FaCalendarAlt,
  FaUsers,
  FaClock,
  FaArrowLeft,
  FaGlobeAsia,
  FaCompass,
  FaUserCircle,
  FaEnvelope,
  FaMountain,
  FaHeart,
  FaShareAlt,
} from "react-icons/fa";

const Details = () => {
  const spot = useLoaderData();
  const navigate = useNavigate();

  const {
    name,
    country,
    cost,
    seasonality,
    travel_time,
    totaVisitorsPerYear,
    username,
    useremail,
    message,
    location,
    photo,
  } = spot;

  const travelInfo = [
    {
      title: "Travel Cost",
      value: cost,
      icon: <FaDollarSign />,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Best Season",
      value: seasonality,
      icon: <FaCalendarAlt />,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Yearly Visitors",
      value: totaVisitorsPerYear,
      icon: <FaUsers />,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
    {
      title: "Travel Duration",
      value: travel_time,
      icon: <FaClock />,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
  ];

  const handleShare = async () => {
    const shareData = {
      title: name,
      text: `Explore ${name}, ${country} with TourAvels!`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Destination link copied!");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Sharing failed:", error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-base-200 pb-16">

      {/* Hero Section */}
      <section className="relative h-[450px] md:h-[600px] overflow-hidden">
        <img
          src={photo}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />

        <div className="relative max-w-7xl mx-auto h-full px-5 md:px-10 flex flex-col justify-between py-8 md:py-12">

          <button
            onClick={() => navigate(-1)}
            className="btn btn-circle bg-white/20 border-white/30 text-white hover:bg-white hover:text-black backdrop-blur-md"
          >
            <FaArrowLeft />
          </button>

          <div className="text-white max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-sm mb-5">
              <FaGlobeAsia />
              Destination Explorer
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 leading-tight">
              {name}
            </h1>

            <p className="flex items-center gap-2 text-lg md:text-xl text-white/90">
              <FaMapMarkerAlt className="text-red-400" />
              {country}
            </p>

            <div className="flex flex-wrap gap-3 mt-7">
              <button
                onClick={handleShare}
                className="btn btn-primary rounded-full px-7"
              >
                <FaShareAlt /> Share Destination
              </button>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  location || `${name}, ${country}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-white/20 text-white border-white/40 hover:bg-white hover:text-black rounded-full px-7 backdrop-blur-md"
              >
                <FaCompass /> Explore Map
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-5 md:px-10">

        {/* Travel Information Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 -mt-10 relative z-10">
          {travelInfo.map((item, index) => (
            <div
              key={index}
              className="card bg-base-100 shadow-xl border border-base-300 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="card-body flex-row items-center gap-4 p-5">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${item.bg} ${item.color}`}
                >
                  {item.icon}
                </div>

                <div className="min-w-0">
                  <p className="text-sm text-base-content/60">
                    {item.title}
                  </p>
                  <h3 className="font-bold text-lg break-words">
                    {item.value || "Not available"}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* About and Location */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-14">

          {/* About Destination */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xl">
                <FaMountain />
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold">
                  Discover {name}
                </h2>
                <p className="text-base-content/60 text-sm">
                  Everything you need to know about this destination
                </p>
              </div>
            </div>

            <div className="card bg-base-100 shadow-md border border-base-300">
              <div className="card-body p-6 md:p-8">
                <h3 className="text-xl font-bold mb-3">
                  About This Destination
                </h3>

                <p className="text-base-content/70 leading-8 text-justify whitespace-pre-line">
                  {message || "No description available for this destination."}
                </p>

                <div className="divider" />

                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-primary" />
                  Location Details
                </h3>

                <p className="text-base-content/70 leading-7">
                  {location || "Location details are not available."}
                </p>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    location || `${name}, ${country}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-primary rounded-full mt-4 w-fit"
                >
                  View on Google Maps <FaCompass />
                </a>
              </div>
            </div>
          </div>

          {/* Destination Highlight */}
          <aside className="space-y-6">

            <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-xl overflow-hidden">
              <div className="card-body p-7">
                <div className="text-4xl mb-3">✈️</div>

                <h3 className="text-2xl font-bold">
                  Your Next Adventure!
                </h3>

                <p className="opacity-90 leading-7">
                  Discover new places, experience different cultures, and
                  create unforgettable memories at {name}.
                </p>

                <div className="divider opacity-30" />

                <p className="text-sm opacity-80">
                  Start exploring and make your journey special with TourAvels.
                </p>
              </div>
            </div>

            {/* Contributor Information */}
            <div className="card bg-base-100 shadow-md border border-base-300">
              <div className="card-body p-6">
                <h3 className="text-xl font-bold mb-4">
                  Added By
                </h3>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-2xl">
                    <FaUserCircle />
                  </div>

                  <div className="min-w-0">
                    <h4 className="font-bold truncate">
                      {username || "Unknown User"}
                    </h4>
                    <p className="text-xs text-base-content/60">
                      Travel Contributor
                    </p>
                  </div>
                </div>

                <div className="divider" />

                <div className="flex items-start gap-3 text-sm text-base-content/70 break-all">
                  <FaEnvelope className="text-primary mt-1 shrink-0" />
                  {useremail || "Email unavailable"}
                </div>
              </div>
            </div>

          </aside>
        </section>

        {/* Bottom Banner */}
        <section className="mt-14 rounded-3xl overflow-hidden bg-base-100 border border-base-300 shadow-lg">
          <div className="p-8 md:p-12 text-center">
            <div className="text-4xl mb-4">🌍</div>

            <h2 className="text-2xl md:text-4xl font-extrabold mb-4">
              Explore More. Travel More.
            </h2>

            <p className="text-base-content/60 max-w-2xl mx-auto mb-7 leading-7">
              Every destination has a story. Discover amazing places and
              find inspiration for your next unforgettable journey.
            </p>

            <button
              onClick={() => navigate(-1)}
              className="btn btn-primary rounded-full px-8"
            >
              <FaArrowLeft /> Explore More Destinations
            </button>
          </div>
        </section>

      </main>
    </div>
  );
};

export default Details;
