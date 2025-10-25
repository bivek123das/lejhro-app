import React, { useRef } from "react";
import { FaRegEye, FaClock, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import tools from "../data/tools.json";

const MoreTools = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (!current) return;

    // Each card width + gap
    const card = current.querySelector("div");
    if (!card) return;

    const cardWidth = card.offsetWidth + 24; // 24px = gap-6 in Tailwind

    if (direction === "left") {
      current.scrollBy({ left: -cardWidth, behavior: "smooth" });
    } else {
      current.scrollBy({ left: cardWidth, behavior: "smooth" });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 relative">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6">More Tools</h2>

      <div className="relative group">
        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-md hover:bg-gray-100 text-gray-700 rounded-full p-2 z-10 opacity-0 group-hover:opacity-100 transition"
        >
          <FaChevronLeft size={18} />
        </button>

        {/* Scrollable Section */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide px-2 snap-x snap-mandatory"
        >
          {tools.map((tool) => (
            <div
              key={tool.id}
              className="min-w-[calc(100%/3-1rem)] bg-white shadow-md rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition flex-shrink-0 snap-start"
            >
              <img
                src={tool.image}
                alt={tool.title}
                className="w-full h-36 object-cover"
              />
              <div className="p-4">
                <h3 className="text-base font-semibold mb-1">{tool.title}</h3>
                <p className="text-gray-500 text-xs mb-2">{tool.date}</p>

                <div className="flex items-center justify-between text-gray-600 text-xs mb-3">
                  <div className="flex items-center gap-1">
                    <FaRegEye size={12} /> <span>{tool.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaClock size={12} /> <span>{tool.readTime}</span>
                  </div>
                </div>

                <button className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1.5 rounded-md w-full transition">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-md hover:bg-gray-100 text-gray-700 rounded-full p-2 z-10 opacity-0 group-hover:opacity-100 transition"
        >
          <FaChevronRight size={18} />
        </button>
      </div>
    </section>
  );
};

export default MoreTools;


