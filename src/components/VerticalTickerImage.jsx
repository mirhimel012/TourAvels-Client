
import React from "react";
import {
  FaArrowDown,
  FaCompass,
  FaGlobeAsia,
  FaHeart,
  FaLocationArrow,
} from "react-icons/fa";

const leftImages = [
  {
    src: "/images/spot1.jpg",
    title: "Into the Wild",
    location: "Nature & Adventure",
  },
  {
    src: "/images/spot2.jpg",
    title: "Find Your Paradise",
    location: "Beautiful Destinations",
  },
  {
    src: "/images/spot3.jpg",
    title: "Beyond the Ordinary",
    location: "Explore More",
  },
  {
    src: "/images/spot4.jpg",
    title: "Chasing Horizons",
    location: "Travel Memories",
  },
];

const rightImages = [
  {
    src: "/images/moment1.jpg",
    title: "Moments That Matter",
    location: "Unforgettable Experiences",
  },
  {
    src: "/images/moment2.jpg",
    title: "Nature's Beauty",
    location: "Peaceful Escapes",
  },
  {
    src: "/images/moment3.jpg",
    title: "A New Perspective",
    location: "Discover The World",
  },
  {
    src: "/images/moment4.jpg",
    title: "Collect Memories",
    location: "Stories Worth Sharing",
  },
];

const ImageColumn = ({ images, direction, className = "" }) => {
  const repeatedImages = [...images, ...images];

  return (
    <div className={`relative h-full overflow-hidden ${className}`}>
      <div className={`gallery-track ${direction}`}>
        {repeatedImages.map((item, index) => (
          <div
            key={`${item.src}-${index}`}
            className="gallery-card relative overflow-hidden rounded-[1.5rem] group"
          >
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Image Caption */}
            <div className="absolute bottom-0 left-0 w-full p-5 md:p-6 translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-purple-200 text-xs md:text-sm font-semibold uppercase tracking-widest">
                {item.location}
              </span>

              <h3 className="text-white text-xl md:text-2xl font-bold mt-2">
                {item.title}
              </h3>

              <div className="w-10 h-1 bg-purple-400 rounded-full mt-3 group-hover:w-20 transition-all duration-500" />
            </div>

            {/* Floating Icon */}
            <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <FaLocationArrow />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const VerticalTickerImage = () => {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-[#0c1020]">

      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center mb-14 md:mb-20">

          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-purple-400/30 bg-purple-500/10 text-purple-200 text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-6">
            <FaGlobeAsia />
            A World of Experiences
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-white tracking-tight leading-tight">
            The World Through
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-indigo-300">
              Our Lens.
            </span>
          </h2>

          <p className="max-w-2xl mx-auto text-gray-400 text-base md:text-lg leading-relaxed mt-6">
            Beautiful places, unforgettable adventures, and little moments
            that make every journey extraordinary.
          </p>
        </div>

        {/* Gallery */}
        <div className="relative max-w-6xl mx-auto">

          {/* Top and Bottom Fade */}
          <div className="absolute z-20 top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#0c1020] to-transparent pointer-events-none" />

          <div className="absolute z-20 bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0c1020] to-transparent pointer-events-none" />

          <div className="grid grid-cols-2 gap-4 md:gap-7 h-[480px] sm:h-[580px] md:h-[680px]">

            <ImageColumn
              images={leftImages}
              direction="gallery-up"
              className="pt-10"
            />

            <ImageColumn
              images={rightImages}
              direction="gallery-down"
              className="pb-10"
            />

          </div>

          {/* Center Floating Card */}
          <div className="absolute z-30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[190px] sm:w-[250px] md:w-[300px]">

            <div className="relative overflow-hidden rounded-3xl border border-white/30 bg-white/15 backdrop-blur-xl shadow-2xl p-5 sm:p-7 md:p-9 text-center">

              <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center mx-auto mb-4 shadow-lg">
                <FaCompass className="text-white text-2xl md:text-3xl" />
              </div>

              <span className="text-purple-200 text-[10px] md:text-xs uppercase font-bold tracking-widest">
                TourAvels
              </span>

              <h3 className="text-white text-xl md:text-3xl font-black mt-2 leading-tight">
                Life is a Beautiful Journey
              </h3>

              <p className="text-gray-300 text-xs md:text-sm mt-3 leading-relaxed">
                Go somewhere new. Feel something unforgettable.
              </p>

              <div className="flex items-center justify-center gap-2 mt-5 text-pink-300">
                <FaHeart />
                <span className="text-xs font-semibold tracking-wide">
                  Made for explorers
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom Message */}
        <div className="flex flex-col items-center mt-14 md:mt-16">

          <p className="text-gray-400 text-sm md:text-base text-center">
            Don't just visit places. Experience them.
          </p>

          <div className="mt-5 w-11 h-11 rounded-full border border-purple-400/40 flex items-center justify-center text-purple-300 animate-bounce">
            <FaArrowDown />
          </div>

        </div>
      </div>

      {/* Animation Styles */}
      <style>{`
        .gallery-track {
          display: flex;
          flex-direction: column;
          gap: 16px;
          width: 100%;
          height: max-content;
        }

        .gallery-card {
          flex-shrink: 0;
          height: 240px;
        }

        .gallery-up {
          animation: galleryUp 32s linear infinite;
        }

        .gallery-down {
          animation: galleryDown 32s linear infinite;
        }

        @keyframes galleryUp {
          from {
            transform: translateY(0);
          }
          to {
            transform: translateY(-50%);
          }
        }

        @keyframes galleryDown {
          from {
            transform: translateY(-50%);
          }
          to {
            transform: translateY(0);
          }
        }

        .gallery-track:hover {
          animation-play-state: paused;
        }

        @media (min-width: 768px) {
          .gallery-card {
            height: 320px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .gallery-track {
            animation: none;
          }
        }
      `}</style>

    </section>
  );
};

export default VerticalTickerImage;
