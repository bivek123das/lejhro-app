import React from "react";
import { AiOutlineEye, AiOutlineClockCircle } from "react-icons/ai";
import articleData from "../data/articleData.json";

const Article = () => {
  const { title, updatedDate, views, readTime, heroImage, sections, summary } = articleData;

  const introduction = sections.find((s) => s.heading === "Introduction");
  const otherSections = sections.filter((s) => s.heading !== "Introduction");

  return (
    <article className="overflow-hidden px-4 sm:px-6 md:px-8 lg:px-0 max-w-5xl mx-auto">
      {/* Title */}
      <h3 className="text-md sm:text-xl md:text-2xl font-extrabold mb-4">{title}</h3>

      {/* Meta */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-gray-600 mb-6">
        <span>Updated on {updatedDate}</span>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 sm:gap-2">
            <AiOutlineEye className="text-gray-500" />
            <span>{views} views</span>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <AiOutlineClockCircle className="text-gray-500" />
            <span>{readTime}</span>
          </div>
        </div>
      </div>

     
      {/* Introduction heading above hero image */}
      {introduction && (
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4">{introduction.heading}</h2>
      )}

      {/* Hero Image */}
      <div className="w-full h-44 sm:h-56 md:h-72 lg:h-96 rounded-lg overflow-hidden mb-6">
        <img
          src={heroImage}
          alt="hero"
          className="w-full h-full object-cover"
        />
      </div>

        {/* Introduction content below hero image */}
        {introduction && (
        <section className="mb-6 text-sm sm:text-base md:text-lg">
          <p>{introduction.content}</p>
        </section>
      )}

      {/* Other sections */}
      <section className="prose prose-sm sm:prose-base md:prose-lg max-w-none space-y-6">
        {otherSections.map((section, idx) => (
          <div key={idx}>
            <h3 className="text-base font-bold sm:text-lg md:text-xl">{section.heading}</h3>
            {section.content && <p className="text-sm sm:text-base md:text-lg">{section.content}</p>}
            {section.list && (
              <ul className="list-disc list-inside text-sm sm:text-base md:text-lg">
                {section.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}

        {/* Summary */}
        <p className="font-semibold mt-4 text-sm sm:text-base md:text-lg">{summary}</p>
      </section>
    </article>
  );
};

export default Article;

