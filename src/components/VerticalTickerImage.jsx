
import React from "react";

const leftImages = [
  "/images/spot1.jpg",
  "/images/spot2.jpg",
  "/images/spot3.jpg",
  "/images/spot4.jpg",
];

const rightImages = [
  "/images/moment1.jpg",
  "/images/moment2.jpg",
  "/images/moment3.jpg",
  "/images/moment4.jpg",
];

const VerticalTickerImage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

      {/* Heading */}
      <div className="text-center mb-12">
        <span className="text-purple-600 text-sm font-bold uppercase tracking-widest">
          Memories and Experiences
        </span>

        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-3">
          Special <span className="text-purple-600">Moments</span>
        </h2>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          Every destination has a story. Explore beautiful moments and get
          inspired for your next adventure.
        </p>
      </div>

      {/* Image Gallery */}
      <div className="relative max-w-5xl mx-auto">
        <div className="grid grid-cols-2 gap-4 md:gap-8 h-[440px] sm:h-[550px] md:h-[620px] overflow-hidden">

          {/* Left Column */}
          <div className="relative overflow-hidden rounded-3xl">
            <div className="animate-tickerUp absolute top-0 left-0 w-full">
              {[...leftImages, ...leftImages].map((src, index) => (
                <div key={index} className="h-56 sm:h-64 md:h-72 pb-4">
                  <div className="relative h-full overflow-hidden rounded-2xl group">
                    <img
                      src={src}
                      alt={`Travel destination ${index + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="relative overflow-hidden rounded-3xl">
            <div className="animate-tickerDown absolute top-0 left-0 w-full">
              {[...rightImages, ...rightImages].map((src, index) => (
                <div key={index} className="h-56 sm:h-64 md:h-72 pb-4">
                  <div className="relative h-full overflow-hidden rounded-2xl group">
                    <img
                      src={src}
                      alt={`Travel memory ${index + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center Label */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-md rounded-full px-5 py-3 shadow-xl border border-purple-100">
          <span className="text-purple-700 font-bold text-sm md:text-base">
            Explore • Experience • Remember
          </span>
        </div>
      </div>

      <style>{`
        @keyframes tickerUp {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }

        @keyframes tickerDown {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }

        .animate-tickerUp {
          animation: tickerUp 24s linear infinite;
        }

        .animate-tickerDown {
          animation: tickerDown 24s linear infinite;
        }

        .animate-tickerUp:hover,
        .animate-tickerDown:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-tickerUp,
          .animate-tickerDown {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default VerticalTickerImage;
