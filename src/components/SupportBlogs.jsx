import React from 'react';
import { AiOutlineEye, AiOutlineClockCircle } from 'react-icons/ai';
import blogs from "../data/blogs.json";

const SupportBlogs = () => {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 md:px-8 py-10">
       <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-center md:text-left">
        Suggested Blogs
      </h2>

      <div className="space-y-6">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white shadow-md rounded-xl p-4 sm:p-6 md:p-8 hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 mb-4">
              {blog.title}
            </h3>

            <div className="text-gray-700 mb-4 space-y-2 text-xs sm:text-sm md:text-base">
              <p>
                <span className="font-medium">Updated on :</span>{' '}
                <span className="text-red-600">{blog.updated}</span>
              </p>
              <p className="flex items-center gap-1 sm:gap-2">
                <AiOutlineEye className="text-gray-500" /> {blog.views} views
              </p>
              <p className="flex items-center gap-1 sm:gap-2">
                <AiOutlineClockCircle className="text-gray-500" /> {blog.readTime} Read
              </p>
            </div>

            <button className="w-full bg-white border-[1px] border-red-500 text-red-500 font-medium py-2 rounded-lg text-sm sm:text-base hover:bg-red-50 transition-colors">
              Read More
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SupportBlogs;
