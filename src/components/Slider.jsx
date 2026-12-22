
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const slides = [
  {
    image: "https://i.ibb.co.com/Q7kWcgMJ/bisnakandi-2692228.jpg",
    location: "Sylhet, Bangladesh",
    title: "Discover Nature's Hidden Paradise",
    description:
      "Explore breathtaking landscapes, crystal-clear rivers, and unforgettable natural beauty.",
  },
  {
    image: "https://i.ibb.co.com/tTGs0fxY/Cos-x.jpg",
    location: "Cox's Bazar, Bangladesh",
    title: "Feel the Beauty of the Ocean",
    description:
      "Experience beautiful beaches, golden sunsets, and the peaceful sound of the sea.",
  },
  {
    image: "https://i.ibb.co.com/Txrxmjfv/River-Beauty.jpg",
    location: "Bangladesh",
    title: "Find Your Peace in Nature",
    description:
      "Let beautiful rivers, green landscapes, and open skies inspire your next journey.",
  },
  {
    image: "https://i.ibb.co.com/Kcw70nGS/sky.jpg",
    location: "Explore the World",
    title: "Every Journey Tells a Story",
    description:
      "Travel beyond familiar places and create memories that stay with you forever.",
  },
];

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const previousSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative w-full h-[520px] md:h-[650px] lg:h-[700px] overflow-hidden bg-gray-900">
      {slides.map((slide, index) => (
        <div
          key={slide.title}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentSlide === index
              ? "opacity-100"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.location}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16">
              <div
                className={`max-w-3xl text-white transition-all duration-700 ${
                  currentSlide === index
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
              >
                <span className="inline-block bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 text-sm font-semibold mb-6">
                  {slide.location}
                </span>

                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight drop-shadow-lg">
                  {slide.title}
                </h1>

                <p className="text-gray-200 text-base md:text-lg lg:text-xl mt-6 max-w-2xl leading-relaxed">
                  {slide.description}
                </p>

                <Link
                  to="/allTouristsSpot"
                  className="inline-flex items-center gap-3 mt-9 px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-full shadow-xl transition-all hover:scale-105"
                >
                  Explore Destinations
                  <FaArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Controls */}
      <div className="absolute bottom-8 left-6 md:left-12 lg:left-16 right-6 flex items-center justify-between">
        <div className="flex gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={currentSlide === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all ${
                currentSlide === index
                  ? "w-10 bg-white"
                  : "w-3 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={previousSlide}
            aria-label="Previous slide"
            className="w-11 h-11 rounded-full border border-white/50 text-white flex items-center justify-center hover:bg-white hover:text-purple-700 transition-all"
          >
            <FaChevronLeft />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="w-11 h-11 rounded-full border border-white/50 text-white flex items-center justify-center hover:bg-white hover:text-purple-700 transition-all"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      {/* Slide Number */}
      <div className="absolute top-8 right-6 md:right-12 text-white font-semibold text-sm">
        0{currentSlide + 1} / 0{slides.length}
      </div>
    </section>
  );
};

export default Slider;
