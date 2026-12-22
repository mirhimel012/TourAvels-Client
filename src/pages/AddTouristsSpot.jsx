
import { useState } from "react";
import Swal from "sweetalert2";
import {
  FaMapMarkerAlt,
  FaGlobeAsia,
  FaCamera,
  FaPlane,
  FaClock,
  FaUsers,
  FaDollarSign,
  FaCalendarAlt,
  FaPaperPlane,
} from "react-icons/fa";

const AddSpot = () => {
  const [loading, setLoading] = useState(false);
  const [photoUrl, setPhotoUrl] = useState("");

  const handleAddSpot = async (event) => {
    event.preventDefault();
    const form = event.target;

    const newSpot = {
      name: form.tourists_spot_name.value.trim(),
      country: form.country_Name.value.trim(),
      cost: form.average_cost.value.trim(),
      seasonality: form.seasonality.value.trim(),
      travel_time: form.travel_time.value.trim(),
      totaVisitorsPerYear: form.totaVisitorsPerYear.value.trim(),
      username: form.username.value.trim(),
      useremail: form.useremail.value.trim(),
      message: form.message.value.trim(),
      location: form.location.value.trim(),
      photo: form.photo.value.trim(),
    };

    try {
      setLoading(true);

      const res = await fetch(
        "https://tour-avels-server.vercel.app/touristsSpot",
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(newSpot),
        }
      );

      if (!res.ok) {
        throw new Error("Failed to add tourist spot");
      }

      const data = await res.json();

      if (data.insertedId) {
        Swal.fire({
          title: "Amazing!",
          text: "Your tourist destination has been added successfully.",
          icon: "success",
          confirmButtonColor: "#7c3aed",
        });

        form.reset();
        setPhotoUrl("");
      } else {
        throw new Error("The spot could not be saved.");
      }
    } catch (error) {
      Swal.fire({
        title: "Oops!",
        text: error.message || "Something went wrong. Please try again.",
        icon: "error",
        confirmButtonColor: "#7c3aed",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "input input-bordered w-full bg-white border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100";

  const labelClass =
    "block text-sm font-semibold text-gray-700 mb-2";

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 px-4 py-12 md:py-16">

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold mb-5">
            <FaPlane />
            Share Your Travel Experience
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-800 mb-4">
            Add a Tourist <span className="text-purple-600">Spot</span>
          </h1>

          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Know an amazing destination? Share its details with our travel
            community and help others discover beautiful places around the world.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-purple-100 overflow-hidden">

          {/* Card Header */}
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6 md:p-8 text-white">
            <h2 className="text-2xl font-bold mb-2">
              Destination Information
            </h2>
            <p className="text-purple-100 text-sm">
              Fill in the details below to publish your destination.
            </p>
          </div>

          <form onSubmit={handleAddSpot} className="p-6 md:p-10 space-y-8">

            {/* Basic Information */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                <FaGlobeAsia className="text-purple-600" />
                Basic Information
              </h3>

              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className={labelClass}>Tourist Spot Name *</label>
                  <input
                    type="text"
                    name="tourists_spot_name"
                    placeholder="e.g. Cox's Bazar"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Country *</label>
                  <input
                    type="text"
                    name="country_Name"
                    placeholder="Enter country name"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Location *</label>
                  <div className="relative">
                    <FaMapMarkerAlt className="absolute left-4 top-4 text-purple-500" />
                    <input
                      type="text"
                      name="location"
                      placeholder="City or exact location"
                      className={`${inputClass} pl-11`}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Average Cost *</label>
                  <div className="relative">
                    <FaDollarSign className="absolute left-4 top-4 text-purple-500" />
                    <input
                      type="text"
                      name="average_cost"
                      placeholder="e.g. $200 - $500"
                      className={`${inputClass} pl-11`}
                      required
                    />
                  </div>
                </div>

              </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* Travel Details */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                <FaPlane className="text-purple-600" />
                Travel Details
              </h3>

              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className={labelClass}>Best Season *</label>
                  <div className="relative">
                    <FaCalendarAlt className="absolute left-4 top-4 text-purple-500" />
                    <input
                      type="text"
                      name="seasonality"
                      placeholder="e.g. October to March"
                      className={`${inputClass} pl-11`}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Travel Time *</label>
                  <div className="relative">
                    <FaClock className="absolute left-4 top-4 text-purple-500" />
                    <input
                      type="text"
                      name="travel_time"
                      placeholder="e.g. 3 days"
                      className={`${inputClass} pl-11`}
                      required
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Total Visitors Per Year *</label>
                  <div className="relative">
                    <FaUsers className="absolute left-4 top-4 text-purple-500" />
                    <input
                      type="text"
                      name="totaVisitorsPerYear"
                      placeholder="e.g. 500000"
                      className={`${inputClass} pl-11`}
                      required
                    />
                  </div>
                </div>

              </div>
            </div>

            <div className="border-t border-gray-100" />

            {/* Description */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-5">
                About This Destination
              </h3>

              <label className={labelClass}>Short Description *</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Describe this beautiful destination, its attractions and what makes it special..."
                className="textarea textarea-bordered w-full bg-white border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-100"
                required
              />
            </div>

            <div className="border-t border-gray-100" />

            {/* Image */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                <FaCamera className="text-purple-600" />
                Destination Image
              </h3>

              <label className={labelClass}>Photo URL *</label>
              <input
                type="url"
                name="photo"
                placeholder="https://example.com/image.jpg"
                className={inputClass}
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                required
              />

              {photoUrl && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-500 mb-2">
                    Image Preview
                  </p>
                  <img
                    src={photoUrl}
                    alt="Destination preview"
                    className="w-full h-56 object-cover rounded-2xl border border-gray-200"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    onLoad={(e) => {
                      e.currentTarget.style.display = "block";
                    }}
                  />
                </div>
              )}
            </div>

            <div className="border-t border-gray-100" />

            {/* User Information */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-5">
                Contributor Information
              </h3>

              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className={labelClass}>Your Name *</label>
                  <input
                    type="text"
                    name="username"
                    placeholder="Enter your name"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Your Email *</label>
                  <input
                    type="email"
                    name="useremail"
                    placeholder="Enter your email"
                    className={inputClass}
                    required
                  />
                </div>

              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-3 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:opacity-60 text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm"></span>
                  Adding Destination...
                </>
              ) : (
                <>
                  <FaPaperPlane />
                  Publish Tourist Spot
                </>
              )}
            </button>

            <p className="text-center text-xs text-gray-400">
              Your contribution helps travelers discover new destinations.
            </p>

          </form>
        </div>

      </div>
    </div>
  );
};

export default AddSpot;
