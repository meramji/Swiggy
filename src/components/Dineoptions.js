// import dineoutRestaurants from "../utils/Dineout.js";
// import Dinecard from "./Dinecard.js";

// function DineOptions() {
//   return (
//     <div className="text-3xl font-bold font-serif w-[95%] pl-33 mt-28 mb-24">
//       <h1>Discover best restaurants on Dineout</h1>
//       <div className="flex flex-nowrap overflow-x-auto mt-5 gap-4">
//         {dineoutRestaurants.map((restdata) => (
//           <Dinecard key={restdata?.info?.id} restdata={restdata}></Dinecard>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default DineOptions;

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import dineoutRestaurants from "../utils/Dineout.js";
import Dinecard from "./Dinecard.js";

export default function DineOptions() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const scrollAmount = 350;
      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div>
      <div className="w-[85%] mx-auto mt-28 mb-24">
        <div className="flex justify-between items-center mb-5">
          <h1 className="text-3xl font-bold font-serif">
            Discover best restaurants on Dineout
          </h1>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 shadow-sm transition-all duration-200"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>

            <button
              onClick={() => scroll("right")}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 shadow-sm transition-all duration-200"
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>
        <div
          ref={scrollRef}
          className="flex flex-nowrap overflow-x-auto gap-4 scroll-smooth"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          <style>
            {`
            div::-webkit-scrollbar {
              display: none;
            }
          `}
          </style>

          {dineoutRestaurants.map((restdata) => (
            <Dinecard key={restdata?.info?.id} restdata={restdata} />
          ))}
        </div>
      </div>
      <div>
        <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/seo/App_download_banner.png" className="mb-4 w-full object-cover" />
      </div>
    </div>
  );
}
