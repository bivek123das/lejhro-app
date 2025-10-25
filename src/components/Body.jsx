import React from "react";
import Article from "./Article";
import SideContent from "./SideContent";
import MoreTools from "./MoreTools";

const Body = () => {
  return (
    <main className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-10 lg:px-20 py-10">
      {/* Breadcrumb */}
      <div className="text-sm pl-4 sm:text-md text-gray-500 mb-4">
        <span className="text-indigo-500 hover:underline cursor-pointer">
          Home
        </span>{" "}
        &gt;{" "}
        <span className="text-indigo-500 cursor-pointer hover:underline">
          Blog
        </span>{" "}
        &gt; How to attract the first 1000 visitors
      </div>

      {/* Flex container for Article and SideContent */}
      <div className="flex flex-col lg:flex-row lg:justify-between gap-10 ">
        {/* Article takes larger width */}
        <div className="flex-1">
          <Article />
        </div>

        {/* SideContent takes smaller width */}
        <aside className="w-full lg:w-1/3">
          <SideContent />
        </aside>
      </div>
      <MoreTools/>
    </main>
  );
};

export default Body;


