
import { useEffect, useState } from "react";
import { FaQuoteLeft } from "react-icons/fa";

const items = [
  "Discover the world's hidden gems",
  "একজন ভালো ভ্রমণকারীর কোনো নির্দিষ্ট পরিকল্পনা নেই",
  "ভ্রমণ প্রথমে তোমাকে নির্বাক করে দেবে, তারপর গল্প বলতে বাধ্য করবে",
  "Make memories that last forever",
  "Adventure begins where plans end",
  "পৃথিবীর প্রতিটি কোণেই একটি নতুন গল্প লুকিয়ে আছে",
  "Travel far enough, and you meet yourself along the way",
  "Life is short and the world is wide — explore as much as you can",
];

const VerticalTicker = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex items-center justify-center gap-4 h-16 md:h-[72px] overflow-hidden rounded-2xl bg-gradient-to-r from-purple-50 via-indigo-50 to-purple-50 border border-purple-100 px-4 shadow-sm">
      <FaQuoteLeft className="shrink-0 text-purple-500 text-lg" />

      <div className="relative w-full h-full flex items-center justify-center">
        {items.map((text, i) => (
          <p
            key={i}
            className={`absolute inset-0 flex items-center justify-center text-center text-sm md:text-lg font-semibold text-purple-800 transition-all duration-700 ${
              i === index
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-4"
            }`}
          >
            {text}
          </p>
        ))}
      </div>
    </div>
  );
};

export default VerticalTicker;
