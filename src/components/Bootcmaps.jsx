import React from "react";
import bootcamps from "../data/bootcamps.json";

const BootCamps = () => {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-10">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6">Bootcamps</h2>

      <div className="space-y-6">
        {bootcamps.map((bootcamp) => (
          <div
            key={bootcamp.id}
            className="bg-white shadow-md rounded-xl p-4 sm:p-6 md:p-8 hover:shadow-lg transition-shadow duration-300"
          >
            {bootcamp.bestseller && (
              <span className="inline-block bg-green-200 text-green-800 text-xs sm:text-sm font-semibold px-2 py-1 rounded-full mb-3">
                Bestseller
              </span>
            )}

            <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-2">
              {bootcamp.title}
            </h3>

            <div className="text-gray-700 mb-4 text-xs sm:text-sm md:text-base">
              <p>
                <span className="font-medium">Start Date :</span>{" "}
                <span className="text-red-600">{bootcamp.startDate}</span>
              </p>
              <p>
                <span className="font-medium">Duration :</span>{" "}
                <span className="text-red-600">{bootcamp.duration}</span>
              </p>
            </div>

            <button className="w-full bg-red-600 text-white font-medium py-2 rounded-lg hover:bg-red-700 transition-colors text-sm sm:text-base">
              View Program
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BootCamps;

