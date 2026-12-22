
import "animate.css";
import {
  FaTree,
  FaUmbrellaBeach,
  FaMountain,
  FaWater,
  FaQuestionCircle,
} from "react-icons/fa";

const faqs = [
  {
    icon: FaTree,
    question: "What makes the Sundarbans unique?",
    answer:
      "The Sundarbans is the world's largest mangrove forest. It is home to the Royal Bengal Tiger, diverse wildlife, and beautiful natural scenery. It is also a UNESCO World Heritage Site.",
  },
  {
    icon: FaUmbrellaBeach,
    question: "Why is Cox's Bazar famous?",
    answer:
      "Cox's Bazar is famous for its long natural sandy beach, beautiful sunsets, and peaceful seaside atmosphere. It is one of Bangladesh's most popular tourist destinations.",
  },
  {
    icon: FaWater,
    question: "Why should I visit Sylhet?",
    answer:
      "Sylhet is known for its green tea gardens, rivers, waterfalls, Jaflong, and Ratargul Swamp Forest. It is a wonderful destination for nature lovers.",
  },
  {
    icon: FaUmbrellaBeach,
    question: "What's special about Saint Martin's Island?",
    answer:
      "Saint Martin's is known for its coral environment, beautiful coastline, and island atmosphere. Visitors should check current travel and environmental restrictions before planning a trip.",
  },
  {
    icon: FaMountain,
    question: "Why is Bandarban a must-visit?",
    answer:
      "Bandarban offers beautiful hills, mountain views, waterfalls, and rich local culture. It is a popular destination for travelers who enjoy nature and adventure.",
  },
];

const Accordion = () => {
  return (
    <div className="max-w-4xl mx-auto">

      {/* Heading */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-700 px-5 py-2 rounded-full text-sm font-bold mb-5">
          <FaQuestionCircle />
          Need Some Help?
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">
          Frequently Asked <span className="text-purple-600">Questions</span>
        </h2>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto leading-relaxed">
          Find helpful information about some of Bangladesh's most beautiful
          travel destinations.
        </p>
      </div>

      {/* Questions */}
      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const Icon = faq.icon;

          return (
            <div
              key={faq.question}
              className="collapse collapse-plus bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md hover:border-purple-200 transition-all"
            >
              <input
                type="radio"
                name="travel-faq"
                defaultChecked={index === 0}
              />

              <div className="collapse-title flex items-center gap-4 text-base md:text-lg font-bold text-gray-800 pr-12">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Icon />
                </span>

                {faq.question}
              </div>

              <div className="collapse-content">
                <p className="text-gray-500 leading-7 pl-14 pr-4">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Message */}
      <div className="mt-10 text-center">
        <p className="text-gray-500">
          Have more questions? Keep exploring and discover your next destination.
        </p>
      </div>

    </div>
  );
};

export default Accordion;
