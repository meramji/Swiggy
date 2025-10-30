import React from "react";

function Shimmerinfo ({ menuCount = 6, categoryCount = 5 }) {
  const categories = Array.from({ length: categoryCount });
  const menus = Array.from({ length: menuCount });

  return (
    <div
      className="w-[80%] mx-auto mt-10"
      role="status"
      aria-busy="true"
      aria-label="Loading restaurant info and menu..."
    >
      <style>
        {`
          @keyframes shimmerMove {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .shimmer {
            position: relative;
            overflow: hidden;
            background-color: rgb(229 231 235); /* gray-200 */
          }
          .dark .shimmer {
            background-color: rgb(55 65 81); /* gray-700 */
          }
          .shimmer::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            width: 50%;
            height: 100%;
            background: linear-gradient(
              90deg,
              rgba(255,255,255,0) 0%,
              rgba(255,255,255,0.6) 50%,
              rgba(255,255,255,0) 100%
            );
            animation: shimmerMove 1.5s infinite;
          }
        `}
      </style>

      {/* 🔹 Search Bar Shimmer */}
      <div className="flex justify-center mb-8">
        <div className="h-10 w-[50%] shimmer rounded-full" />
      </div>

      {/* 🔹 Category Buttons Shimmer */}
      <div className="flex flex-wrap gap-3 justify-center mb-10">
        {categories.map((_, i) => (
          <div key={i} className="w-24 h-8 shimmer rounded-full" />
        ))}
      </div>

      {/* 🔹 Restaurant Info Shimmer */}
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-6">
          <div className="w-28 h-28 shimmer rounded-lg" />
          <div className="space-y-3">
            <div className="h-6 w-48 shimmer rounded-md" />
            <div className="h-4 w-36 shimmer rounded-md" />
            <div className="h-4 w-24 shimmer rounded-md" />
          </div>
        </div>
        <div className="h-12 w-20 shimmer rounded-md" />
      </div>

      {/* 🔹 Divider */}
      <div className="h-[2px] w-full bg-gray-200 dark:bg-gray-700 mb-10" />

      {/* 🔹 Menu Items Grid Shimmer */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {menus.map((_, i) => (
          <div
            key={i}
            className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm flex flex-col gap-3"
          >
            <div className="h-32 w-full shimmer rounded-xl" />
            <div className="h-5 w-3/4 shimmer rounded-md" />
            <div className="h-4 w-1/2 shimmer rounded-md" />
            <div className="h-4 w-5/6 shimmer rounded-md" />
            <div className="flex justify-between mt-3">
              <div className="h-8 w-20 shimmer rounded-full" />
              <div className="h-8 w-20 shimmer rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shimmerinfo;
