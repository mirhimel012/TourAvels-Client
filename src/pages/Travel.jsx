
import { motion } from "motion/react";
import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  Camera,
  CheckCircle2,
  Clock3,
  MapPin,
  Route,
  Compass,
  Users,
  Clock,
} from "lucide-react";

// ========================================
// TRAVEL DATA
// ========================================

const trips = [
  {
    id: 1,
    title: "Saint Martin's Island",
    location: "Saint Martin's Island, Bangladesh",
    date: "23–27 November 2026",
    sortDate: "2026-11-24",
    type: "Completed",
    description:
      "বাংলাদেশের একমাত্র Coral Island—Saint Martin—দেখার ইচ্ছা অনেকদিনের ছিল। অবশেষে ২০২৬ সালের ২৩ নভেম্বর, সোমবার, সেই স্বপ্নের Journey শুরু হয়। Dhaka থেকে Train-এ করে Cox's Bazar-এর উদ্দেশ্যে রওনা দিই। পুরো Train Journey-টাই ছিল Excitement-এ ভরা, কারণ সামনে অপেক্ষা করছিল জীবনের প্রথম Ship Journey আর বহুদিনের কাঙ্ক্ষিত Saint Martin Trip। Cox's Bazar-এ এক রাত কাটানোর পর পরদিন সকালে Nuniachora BIWTA Ghat থেকে MV Bara Auliya-তে উঠে Saint Martin-এর উদ্দেশ্যে যাত্রা শুরু করি। এটাই ছিল আমার জীবনের প্রথম Ship Journey, আর সত্যি বলতে এটি আমার কল্পনার চেয়েও অনেক বেশি সুন্দর ছিল। চারদিকে শুধু নীল সমুদ্র, ঠান্ডা বাতাস, শত শত Gangchil-এর উড়ে বেড়ানো, আর মাথার ওপর ঝকঝকে Sunlight—মনে হচ্ছিল যেন কোনো Movie Scene-এর ভেতর দাঁড়িয়ে আছি। Ship-এর Deck-এ দাঁড়িয়ে সমুদ্রের দিকে তাকিয়ে থাকা, Camera-য় নিজের জীবনের কিছু Favourite Photo তুলে রাখা—সব মিলিয়ে Journey-টাই ছিল এক অসাধারণ Experience। Island-এ পৌঁছে আমাদের থাকার ব্যবস্থা ছিল Coral Haze Beach Resort-এ। Beach-এর একদম কাছেই Resort হওয়ায় সকাল-বিকেল সমুদ্রের সৌন্দর্য উপভোগ করার আলাদা একটা অনুভূতি ছিল। পরপর দুই দিন পুরো Saint Martin Island ঘুরে দেখেছি। কখনো Cycling করে, কখনো দীর্ঘ Beach Walk-এ, আবার কখনো শুধু ঢেউয়ের শব্দ শুনে সমুদ্রের ধারে বসে সময় কাটিয়েছি। Island-এর প্রায় প্রতিটি কোণই নিজের মতো করে সুন্দর, আর প্রতিবার ঘুরতে বের হলে নতুন কিছু আবিষ্কার করার মতো অনুভূতি হতো। এই Trip-এর সবচেয়ে মজার বিষয় ছিল, Saint Martin-এর Weather। দুই দিন আর দুই রাত—আমাদের পুরো Group-এরই একই কথা ছিল, এই Island-এর পরিবেশ আর আবহাওয়ার একটা অদ্ভুত Magic আছে! সবাই মজা করে বলছিল, এই Weather-এ না চাইতেও কারও না কারও প্রেমে পড়ে যেতে ইচ্ছে করে! এমনকি আমাদের একজন Married Friend-ও হাসতে হাসতে একই কথা বলেছিল। সেই হাসি-ঠাট্টা আর অসংখ্য মজার মুহূর্ত Trip-টাকে আরও বেশি Memorable করে তুলেছিল। সব মিলিয়ে Train Journey, প্রথম Ship Experience, নীল সমুদ্র, Gangchil, সুন্দর Resort, বন্ধুদের সাথে কাটানো অসংখ্য হাসির মুহূর্ত আর Saint Martin-এর শান্ত সৌন্দর্য—সবকিছু মিলিয়ে এটি ছিল আমার জীবনের অন্যতম সেরা Travel Experience। কিছু জায়গা শুধু দেখা হয় না, অনুভবও করা হয়। আমার কাছে Saint Martin ঠিক তেমনই একটি জায়গা, যেখানে আবারও একদিন ফিরে যেতে চাই—হয়তো একই সমুদ্র থাকবে, একই ঢেউ থাকবে, কিন্তু সেই মুহূর্তগুলো আর কখনো ঠিক আগের মতো হবে না।",
    tags: [
      "Coral Island",
      "First Ship Journey",
      "Beach",
      "Blue Water",
      "Cycling",
      "Sunrise",
      "Sunset",
    ],
    companions: ["Afridi", "Naeem", "Rahmat"],
    image: "/images/travel/mir_martin.jpg",
  },
  {
    id: 2,
    title: "Netrakona Bike Tour",
    location: "Netrakona, Bangladesh",
    date: "6 October 2026",
    sortDate: "2026-10-06",
    type: "Completed",
    description:
      "প্রায় ৩০০ কিলোমিটারের Bike Journey, প্রায় ১৯ ঘণ্টার রোমাঞ্চকর এক অভিযান! নেত্রকোনার পাঁচগাঁও ও কলমাকান্দার পথে ঘুরতে ঘুরতে আবিষ্কার করি ভারত-বাংলাদেশ সীমান্তের কাছাকাছি কিছু অসাধারণ সুন্দর জায়গা। কিন্তু আসল climax শুরু হয় ফেরার পথে! BGB-র নজরে পড়ে যাওয়ার পর প্রায় ১০ মিনিট রোদে দাঁড়িয়ে থাকতে হয়, এরপর প্রায় ১ ঘণ্টা আটকে থাকার মতো এক অপ্রত্যাশিত পরিস্থিতির মুখোমুখি হই। তখনই বুঝতে পারি, ঘুরতে ঘুরতে কতটা সীমান্তের ভেতরে চলে গিয়েছিলাম! সেই টানটান উত্তেজনার অভিজ্ঞতা সঙ্গে নিয়েই পরে বিকেলে পৌঁছে যাই দুর্গাপুরের বিজয়পুর লেকে। ছবি তোলা, নতুন জায়গা আবিষ্কার আর অসাধারণ মুহূর্ত—সব মিলিয়ে এই journey শুধু একটা Bike Tour নয়, বরং জীবনের অন্যতম স্মরণীয় Adventure!",
    tags: ["Bike Tour", "Road Trip", "Border Adventure"],
    companions: ["Afridi"],
    image: "/images/travel/Netrakona_1.jpeg",
  },
  {
    id: 3,
    title: "Moheshkhali Island",
    location: "Cox's Bazar, Bangladesh",
    date: "22–26 January 2026",
    sortDate: "2026-01-22",
    type: "Completed",
    description:
      "একটি অসাধারণ Island Adventure, যেখানে ছিল সমুদ্রের সৌন্দর্য, প্রকৃতির মাঝে Camping আর জীবনের কিছু unforgettable মুহূর্ত! Moheshkhali Island-এ Tent-এ রাত কাটানো, গভীর রাতে বনের মধ্যে BBQ করে খাওয়া আর নির্জন Beach-এ সবাই মিলে Football খেলা—সবকিছুই ছিল অসাধারণ। কিন্তু আসল climax শুরু হয় যখন একা একা Beach-এর পাশ দিয়ে হাঁটতে হাঁটতে অনেক দূরে চলে যাই! ভাটা থাকায় Beach ছিল বিশাল, আর হাঁটতে হাঁটতে কখন যে সবার কাছ থেকে এতটা দূরে চলে গিয়েছিলাম, বুঝতেই পারিনি। পরে জোয়ারের পানি আসতে শুরু করলে বালুর ওপর থাকা Footprints-গুলোও হারিয়ে যায়! ফিরে আসার কোনো পরিষ্কার পথ না পেয়ে শেষ পর্যন্ত পাশের Jungle-এর ভেতর দিয়ে ফিরতে হয়। সেই মুহূর্তের অনিশ্চয়তা, চারপাশের নিস্তব্ধতা আর প্রকৃতির মাঝে একা পথ খুঁজে ফেরার অভিজ্ঞতা ছিল ভীষণ Thrilling! সব মিলিয়ে Camping, BBQ, Football আর সেই unexpected Jungle Adventure—Moheshkhali-এর এই Trip আমার জীবনের অন্যতম স্মরণীয় ও রোমাঞ্চকর অভিজ্ঞতা!",
    tags: [
      "Island Adventure",
      "Beach Camping",
      "Beach Football",
      "Jungle Adventure",
    ],
    companions: [
      "Afridi",
      "Arif",
      "Ashik",
      "Naeem",
      "Rahmat",
      "Sagor Bhai",
    ],
    image: "/images/travel/Maheshkhali.jpeg",
  },
  {
    id: 4,
    title: "Sitakunda Tour",
    location: "Chattogram, Bangladesh",
    date: "24–27 February 2025",
    sortDate: "2025-02-24",
    type: "Completed",
    description:
      "বিকেলে class শেষ করে ফিরতে ফিরতে প্রায় ৫:৩০ বেজে যায়। হঠাৎ করেই plan হয় একটা Tour-এ যাব! কেউ বলে সিলেট, কেউ বলে পঞ্চগড়, আবার কেউ বলে নোয়াখালী। শেষ পর্যন্ত সিদ্ধান্ত হলো সীতাকুণ্ড যাব। হাতে সময় ছিল মাত্র ৩ ঘণ্টা, আর plan ছিল রাত ১১টার train ধরার। কিন্তু আমরা তো সব জায়গাতেই late করার expert! বাংলা সিনেমার পুলিশের মতো 😅 শেষ পর্যন্ত Train miss করে ফেলি।\n\nএরপর শুরু হয় আসল drama! পরের train ছিল রাত ১:৩০-এর Mail Train। Ticket কেটে অপেক্ষা করার পর train আসতেই দেখি gate খোলে না! অনেক ঝামেলার পর ticket-এর টাকা ফেরত পাই। তারপর Airport Railway Station থেকে Uber নিয়ে ছুটে যাই সায়েদাবাদ Bus Terminal-এ। উদ্দেশ্য একটাই—যেভাবেই হোক সীতাকুণ্ড পৌঁছাতে হবে!\n\nঅবশেষে bus journey শুরু হয়, আর আমাদের target ছিল সকাল ৮–৯টার মধ্যে সীতাকুণ্ড পৌঁছানো। সেখানে পৌঁছে প্রথমেই যাই মহামায়া লেকে। চারপাশের সবুজ প্রকৃতি আর লেকের সুন্দর পরিবেশ উপভোগ করার পর দুপুরে সীতাকুণ্ড শহরে ফিরে আসি। এরপরই plan করি আরও একদিন থাকব, কারণ এত দূরে এসে adventure অর্ধেক করে ফিরে যাওয়ার কোনো মানেই হয় না!\n\nদুপুরের খাবার খেয়ে বেরিয়ে পড়ি সীতাকুণ্ড ইকো পার্কে। সেখানে ঝরনা দেখা আর পাহাড়ি পরিবেশ উপভোগ করার মধ্য দিয়ে প্রথম দিনের adventure শেষ হয়। কিন্তু আমাদের আসল thrill তখনও বাকি!\n\nদ্বিতীয় দিন শুরু হয় আরও এক নতুন adventure দিয়ে—সোনাইছড়ি ট্রেইল ভ্রমণ! কোনো guide ছাড়াই jungle-এর ভেতর দিয়ে trail explore করতে শুরু করি। চারপাশে ঘন জঙ্গল, পাহাড়ি পথ আর অজানা পরিবেশ—সবকিছু মিলিয়ে experience-টা ছিল একদম অন্যরকম। কিন্তু আসল climax আসে যখন জঙ্গলের ভেতরে এক লোক দা হাতে আমাদের ভয় দেখায়! মুহূর্তের মধ্যে পরিবেশটা বেশ tense হয়ে যায়। এমন পরিস্থিতির জন্য আমরা একদমই prepared ছিলাম না। তবুও সতর্ক থেকে trail explore করি, ঝরনা দেখি, আর অবশেষে ফিরে এসে স্বস্তির নিঃশ্বাস ফেলি। Adventure যে এতটা thrilling হতে পারে, সেটা সেদিন ভালোভাবেই বুঝেছিলাম!\n\nঝরনা দেখে ফিরে খাবার খেয়ে কিছুটা বিশ্রাম নিই। এরপর দিনের শেষ গন্তব্য গুলিয়াখালী সি বিচ। কিন্তু এখানেও adventure আমাদের পিছু ছাড়েনি! আমরা যখন বিচের দিকে যাচ্ছিলাম, তখন ভাটার কারণে পানি সরে যাচ্ছিল। কিন্তু আমরা তো adventure-এর জন্য পাগল! তাই কাদা মাড়িয়ে boat নেওয়ার সিদ্ধান্ত নিয়ে ফেলি। শেষ পর্যন্ত boat নিয়ে সমুদ্রের দিকে ঘুরতে বের হই, আর উপভোগ করি জীবনের অন্যতম সুন্দর sunset! 🌅\n\nকিন্তু ফেরার সময় বুঝতে পারি, adventure-এর আসল মজা কখনো কখনো ফেরার পথেই লুকিয়ে থাকে! ততক্ষণে ভাটা পুরোপুরি নেমে গেছে। Boat থেকে নেমে কাদার মধ্য দিয়ে প্রায় ৫০০ মিটার হেঁটে ফিরতে হয়। ক্লান্তি, হাসাহাসি, কাদা আর endless memories—সব মিলিয়ে পুরো journey-টাই ছিল অসাধারণ!\n\nLast-minute plan, missed train, পাহাড়ি ঝরনা, অজানা জঙ্গলের thrill আর সমুদ্রের বুকে sunset—সবকিছু মিলিয়ে সীতাকুণ্ড tour শুধু একটা trip ছিল না, বরং জীবনের অন্যতম স্মরণীয় ও রোমাঞ্চকর Adventure! 🔥",
    tags: ["Adventure", "Hiking", "Waterfall", "Beach"],
    companions: ["Ashik", "Naeem", "Rahmat", "Robin", "Turjo"],
    image: "/images/travel/Sitakunda.JPG",
  },
  {
    id: 5,
    title: "Netrakona Bike Tour",
    location: "Netrakona, Bangladesh",
    date: "17 October 2024",
    sortDate: "2024-10-17",
    type: "Completed",
    description:
      "বন্ধুদের সঙ্গে নেত্রকোনার পথে এক দীর্ঘ Bike Tour! খোলা রাস্তায় Bike নিয়ে ছুটে চলা, প্রকৃতির সৌন্দর্য উপভোগ করা, নতুন জায়গা explore করা আর পথজুড়ে তৈরি হওয়া অসংখ্য স্মৃতি—সব মিলিয়ে ছিল এক অসাধারণ Road Trip। গন্তব্যের চেয়েও সুন্দর ছিল আমাদের Journey, আর প্রতিটি মুহূর্ত হয়ে থাকবে জীবনের একেকটি Unforgettable Memory! 🏍️🔥",
    tags: ["Bike Tour", "Road Trip", "Adventure"],
    companions: [
      "Adib",
      "Akram",
      "Aman",
      "Raihan",
      "Rohan",
      "Sani",
      "Sazzad",
    ],
    image: "/images/travel/Netrakona.jpeg",
  },
  {
    id: 6,
    title: "Cox's Bazar Tour",
    location: "Cox's Bazar, Bangladesh",
    date: "18–21 April 2024",
    sortDate: "2024-04-18",
    type: "Completed",
    description:
      "A seaside escape filled with beach walks, ocean views, and beautiful coastal sunsets.",
    tags: ["Beach", "Sunset", "Sea Adventure", "Travel"],
    companions: ["Meal", "Naeem", "Ovi", "Rahmat", "Ratul"],
    image: "/images/travel/cox.jpeg",
  },
  {
    id: 7,
    title: "Sylhet Tour",
    location: "Sylhet, Bangladesh",
    date: "5–7 January 2024",
    sortDate: "2024-01-05",
    type: "Completed",
    description:
      "A journey to Sylhet to enjoy its natural beauty, peaceful surroundings, and memorable travel experiences.",
    tags: ["Nature", "Waterfall", "Tea Gardens", "Adventure"],
    companions: [
      "Ifaz",
      "Jamil",
      "Joy",
      "Mahboob",
      "Muntasir",
      "Rahmat",
    ],
    image: "/images/travel/sylhet.jpeg",
  },
  {
    id: 8,
    title: "Annapurna Base Camp",
    location: "Annapurna Base Camp, Nepal",
    date: "Coming Soon",
    sortDate: "2027-00-00",
    type: "Upcoming",
    description:
      "A dream adventure awaits in the heart of the Himalayas. Trekking through peaceful mountain villages, lush forests, suspension bridges, and breathtaking alpine landscapes, the journey to Annapurna Base Camp promises unforgettable sunrises, snow-covered peaks, and memories that will last a lifetime.",
    tags: [
      "Himalayan Trek",
      "Adventure",
      "Mountains",
      "Snow",
      "Sunrise",
      "Nature",
      "Nepal",
    ],
    companions: [],
    image: "/images/travel/ABC_Nepal.jpg",
  },
];

// ========================================
// SORT TRIPS
// ========================================

const sortedTrips = [...trips].sort((a, b) =>
  b.sortDate.localeCompare(a.sortDate)
);

// ========================================
// TRIP DESCRIPTION
// ========================================

function TripDescription({ description }) {
  const [expanded, setExpanded] = useState(false);

  const maxLength = 180;
  const isLong = description.length > maxLength;

  return (
    <div>
      <p className="whitespace-pre-line text-sm leading-6 text-white/55">
        {isLong && !expanded
          ? `${description.slice(0, maxLength).trimEnd()}...`
          : description}
      </p>

      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-2 text-xs font-semibold text-violet-300 transition-colors duration-200 hover:text-violet-200"
        >
          {expanded ? "See less ↑" : "See more ↓"}
        </button>
      )}
    </div>
  );
}

// ========================================
// TRIP CARD
// ========================================

function TripCard({ trip, index }) {
  const isUpcoming = trip.type === "Upcoming";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.04, 0.2),
      }}
      whileHover={{
        y: -6,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      className={`group relative isolate overflow-hidden rounded-3xl border bg-[#0d0e15] transition-[border-color,box-shadow] duration-300 ${
        isUpcoming
          ? "border-violet-400/30 shadow-[0_12px_50px_-25px_rgba(139,92,246,0.25)] hover:border-violet-300/60 hover:shadow-[0_24px_65px_-25px_rgba(139,92,246,0.35)]"
          : "border-white/[0.09] hover:border-white/20 hover:shadow-[0_24px_65px_-30px_rgba(139,92,246,0.3)]"
      }`}
    >
      {/* Image */}
      <div className="relative isolate aspect-video overflow-hidden bg-[#0d0e15]">
        {trip.image ? (
          <img
            src={trip.image}
            alt={`${trip.title} travel photo`}
            className="absolute inset-0 block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            draggable="false"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-violet-500/[0.10] via-[#10131d] to-cyan-500/[0.08]">
            <div className="flex size-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-violet-300">
              <Camera size={25} strokeWidth={1.4} />
            </div>

            <span className="text-xs tracking-wide text-white/40">
              Travel memories coming soon
            </span>
          </div>
        )}

        {/* Image overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0e15] via-[#0d0e15]/10 to-black/20" />

        {/* Status badge */}
        <div className="absolute left-4 top-4 z-10 sm:left-5 sm:top-5">
          {isUpcoming ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-[#171322]/90 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-200">
              <Clock3 size={12} />
              Upcoming
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/70 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/85">
              <CheckCircle2 size={13} />
              Completed
            </span>
          )}
        </div>

        {/* Trip number */}
        <span className="absolute right-4 top-4 z-10 rounded-xl border border-white/15 bg-black/60 px-3 py-2 font-mono text-[11px] text-white/80 sm:right-5 sm:top-5">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Image title */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-white/80">
            <MapPin size={13} className="shrink-0 text-violet-300" />
            {trip.location}
          </p>

          <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {trip.title}
          </h3>
        </div>
      </div>

      {/* Details */}
      <div className="relative -mt-px bg-[#0d0e15] p-5 sm:p-6">
        {/* Description */}
        <TripDescription description={trip.description} />

        {/* Journey Partners */}
        {trip.companions?.length > 0 && (
          <div className="mt-5 rounded-2xl border border-violet-400/10 bg-violet-400/[0.035] p-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                <Users size={15} />
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/65">
                  Journey Partners
                </p>
                <p className="mt-0.5 text-[11px] text-white/35">
                  Shared memories, better journeys
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {trip.companions.map((name) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#111119] px-3 py-2 text-xs font-medium text-white/75 transition-colors duration-300 group-hover:border-violet-300/20"
                >
                  <span className="size-1.5 rounded-full bg-violet-300/70" />
                  {name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Trip Highlights */}
        {trip.tags?.length > 0 && (
          <div className="mt-5 border-t border-white/[0.07] pt-4">
            <div className="mb-2.5 flex items-center gap-2">
              <Route size={13} className="text-white/35" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/35">
                Trip Highlights
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {trip.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-white/[0.04] px-2.5 py-1.5 text-[10px] font-medium text-white/45 transition-colors duration-300 group-hover:bg-white/[0.06] group-hover:text-white/65"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
}

// ========================================
// MAIN TRAVEL PAGE
// ========================================

export default function Travel() {
  const upcomingCount = sortedTrips.filter(
    (trip) => trip.type === "Upcoming"
  ).length;

  const completedCount = sortedTrips.filter(
    (trip) => trip.type === "Completed"
  ).length;

  return (
    <main className="relative isolate min-h-screen w-full overflow-hidden bg-[#080910] text-white">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-[900px] h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* Background Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(#ffffff 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="relative z-10">
        {/* ========================================
            HERO SECTION
        ======================================== */}

        <section className="relative px-5 pb-16 pt-20 text-center sm:pb-20 sm:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl"
          >
            {/* Label */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/[0.07] px-4 py-2">
              <Compass size={15} className="text-violet-300" />
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-violet-300">
                Personal Travel Journal
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-7xl lg:text-8xl">
              Miles
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
                {" "}& Memories
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/45 sm:text-base">
              Every destination has a story. Every journey creates a
              memory. A collection of places I've explored, adventures
              I've experienced, and moments I'll never forget.
            </p>

            {/* Hero Button */}
            <a
              href="#journey"
              className="mt-9 inline-flex items-center gap-3 rounded-full border border-violet-400/20 bg-violet-500/10 px-6 py-3.5 text-sm font-semibold text-violet-200 transition-all duration-300 hover:border-violet-300/40 hover:bg-violet-500/20"
            >
              Explore the Journey
              <ArrowDown size={16} />
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-3 sm:gap-5"
          >
            {[
              {
                number: sortedTrips.length,
                label: "Total Journeys",
                icon: <Route size={17} />,
              },
              {
                number: completedCount,
                label: "Completed",
                icon: <CheckCircle2 size={17} />,
              },
              {
                number: upcomingCount,
                label: "Upcoming",
                icon: <Compass size={17} />,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.035] px-2 py-5 backdrop-blur-xl sm:px-5 sm:py-6"
              >
                <div className="mb-3 flex justify-center text-violet-300">
                  {stat.icon}
                </div>

                <p className="text-3xl font-bold text-white sm:text-4xl">
                  {stat.number}
                </p>

                <p className="mt-2 text-[10px] font-medium text-white/40 sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Hero Bottom Decoration */}
          <div className="mx-auto mt-16 h-px max-w-5xl bg-gradient-to-r from-transparent via-violet-400/20 to-transparent" />
        </section>

        {/* ========================================
            JOURNEY SECTION
        ======================================== */}

        <section className="mx-auto max-w-7xl px-5 py-6 sm:px-8 sm:py-10">
          {/* Journey Section Header */}
          <motion.div
            id="journey"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative scroll-mt-24 pt-12 sm:pt-16"
          >
            {/* Top Accent */}
            <div className="mb-7 h-px w-20 bg-gradient-to-r from-violet-400 via-cyan-400 to-transparent" />

            {/* Section Label */}
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/15 bg-violet-400/[0.06] px-3.5 py-2">
              <Route size={13} className="text-violet-300" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-violet-300">
                The Road So Far
              </span>
            </div>

            {/* Heading and Description */}
            <div className="mt-5 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.7rem]">
                  Every trip leaves
                  <span className="block bg-gradient-to-r from-violet-300 via-fuchsia-200 to-cyan-300 bg-clip-text text-transparent">
                    a story behind.
                  </span>
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
                  From unforgettable destinations to unexpected
                  adventures, explore the moments, places, and
                  experiences that have shaped my journey so far.
                </p>
              </div>

              {/* Timeline Badge */}
              <div className="flex w-fit shrink-0 items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-3 backdrop-blur-xl">
                <div className="flex size-9 items-center justify-center rounded-xl bg-violet-400/10">
                  <Clock size={17} className="text-violet-300" />
                </div>

                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/35">
                    Journey Timeline
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white/80">
                    Latest to earliest
                  </p>
                </div>

                <ArrowDown size={15} className="ml-2 text-violet-300/70" />
              </div>
            </div>

            {/* Bottom Divider */}
            <div className="mt-8 h-px w-full bg-gradient-to-r from-white/10 via-white/[0.05] to-transparent" />
          </motion.div>

          {/* ========================================
              ROAD TIMELINE
          ======================================== */}

          <div className="relative mt-10 sm:mt-14">
            {/* Ambient Glow */}
            <div className="pointer-events-none absolute left-1/2 top-10 hidden h-[85%] w-40 -translate-x-1/2 bg-violet-500/[0.04] blur-3xl sm:block" />

            {/* Road */}
            <div className="absolute bottom-8 left-[13px] top-4 w-[3px] rounded-full bg-gradient-to-b from-violet-400/60 via-violet-300/20 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

            {/* Road Markings */}
            <div className="absolute bottom-8 left-[14px] top-4 border-l border-dashed border-violet-300/35 sm:left-1/2 sm:-translate-x-1/2" />

            <div className="space-y-12 sm:space-y-20">
              {sortedTrips.map((trip, index) => {
                const isLeft = index % 2 !== 0;

                return (
                  <motion.div
                    key={trip.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.55,
                      delay: Math.min(index * 0.04, 0.2),
                    }}
                    className="relative grid grid-cols-[28px_minmax(0,1fr)] gap-4 sm:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)] sm:gap-5"
                  >
                    {/* Road Marker */}
                    <div className="relative z-10 col-start-1 row-start-1 flex justify-center sm:col-start-2">
                      <div
                        className={`relative mt-7 flex size-7 items-center justify-center rounded-full border bg-[#0b0b12] transition duration-300 hover:scale-110 ${
                          trip.type === "Upcoming"
                            ? "border-cyan-300/60 shadow-[0_0_0_5px_rgba(34,211,238,0.06),0_0_25px_rgba(34,211,238,0.2)]"
                            : "border-violet-300/50 shadow-[0_0_0_5px_rgba(139,92,246,0.06),0_0_25px_rgba(139,92,246,0.2)]"
                        }`}
                      >
                        <span
                          className={`size-2 rounded-full ${
                            trip.type === "Upcoming"
                              ? "bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.8)]"
                              : "bg-violet-300 shadow-[0_0_10px_rgba(167,139,250,0.8)]"
                          }`}
                        />
                      </div>
                    </div>

                    {/* Desktop Date Details */}
                    <div
                      className={`hidden pt-8 sm:flex ${
                        isLeft
                          ? "col-start-3 row-start-1 justify-start text-left"
                          : "col-start-1 row-start-1 justify-end text-right"
                      }`}
                    >
                      <div className="max-w-xs">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 ${
                            isLeft ? "" : "flex-row-reverse"
                          } ${
                            trip.type === "Upcoming"
                              ? "border-cyan-300/15 bg-cyan-300/[0.04] text-cyan-200/80"
                              : "border-white/[0.08] bg-white/[0.025] text-white/50"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              trip.type === "Upcoming"
                                ? "bg-cyan-300"
                                : "bg-violet-400"
                            }`}
                          />

                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">
                            {trip.type === "Upcoming"
                              ? "Next adventure"
                              : `Journey ${String(index + 1).padStart(2, "0")}`}
                          </span>
                        </span>

                        <p className="mt-4 text-sm font-medium leading-6 text-violet-200/90">
                          {trip.date}
                        </p>

                        <p className="mt-2 text-xs leading-5 text-white/30">
                          {trip.type === "Upcoming"
                            ? "A new memory waiting to happen."
                            : "A memory collected along the way."}
                        </p>

                        <div
                          className={`mt-4 flex items-center gap-1.5 ${
                            isLeft ? "" : "justify-end"
                          }`}
                        >
                          <span className="h-px w-8 bg-violet-400/35" />
                          <span className="size-1 rounded-full bg-violet-300/70" />
                        </div>
                      </div>
                    </div>

                    {/* Trip Card */}
                    <div
                      className={`col-start-2 row-start-1 min-w-0 sm:col-span-1 ${
                        isLeft ? "sm:col-start-1" : "sm:col-start-3"
                      }`}
                    >
                      {/* Mobile Date */}
                      <div className="mb-3 flex items-center gap-2 sm:hidden">
                        <span
                          className={`flex size-7 items-center justify-center rounded-lg border font-mono text-[10px] ${
                            trip.type === "Upcoming"
                              ? "border-cyan-300/20 bg-cyan-300/[0.06] text-cyan-200"
                              : "border-violet-400/20 bg-violet-400/[0.07] text-violet-200"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="text-xs font-medium text-violet-200/80">
                          {trip.date}
                        </span>
                      </div>

                      <div className="group relative">
                        <div className="pointer-events-none absolute -inset-2 rounded-[2rem] bg-violet-500/[0.035] opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />

                        <TripCard trip={trip} index={index} />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Timeline Ending */}
            <div className="relative z-10 mt-14 flex flex-col items-center sm:mt-20">
              <div className="flex size-11 items-center justify-center rounded-full border border-violet-300/20 bg-[#10101a] text-violet-300 shadow-[0_0_25px_rgba(139,92,246,0.12)]">
                <MapPin size={18} strokeWidth={1.5} />
              </div>

              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/35">
                The journey continues
              </p>

              <p className="mt-2 text-center text-sm text-white/55">
                More roads. More stories. More memories.
              </p>
            </div>
          </div>

          {/* ========================================
              CLOSING SECTION
          ======================================== */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mt-20 overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.035] via-[#0d0e15] to-violet-500/[0.05] px-6 py-10 text-center sm:px-10 sm:py-14"
          >
            <div className="pointer-events-none absolute -right-10 -top-16 size-48 rounded-full bg-violet-500/[0.08] blur-3xl" />

            <div className="relative">
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                <Compass size={25} strokeWidth={1.5} />
              </div>

              <h2 className="mt-5 text-2xl font-semibold text-white sm:text-3xl">
                More roads. More stories.
              </h2>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-white/45">
                The journey continues. More destinations, photographs,
                adventures, and memories will find their place here.
              </p>

              <div className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">
                Keep Exploring
                <ArrowUpRight size={15} />
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
