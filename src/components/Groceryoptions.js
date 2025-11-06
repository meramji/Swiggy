// import GroceryGrid from "../utils/Grocery.js";
// import GroceryCard from "./Grocerycard.js";

// function GroceryOptions() {
//   return (
//     <div className="mt-28">
//       <h1 className="text-2xl font-semibold font-serif ml-35 mb-5">
//         Shop groceries on Instamart
//       </h1>
//       <div className="w-[90%] container mx-auto flex flex-nowrap overflow-x-auto gap-7 pl-17">
//         {GroceryGrid.map((FoodData) => (
//           <GroceryCard key={FoodData.id} FoodData={FoodData}></GroceryCard>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default GroceryOptions;

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import GroceryGrid from "../utils/Grocery.js";
import GroceryCard from "./Grocerycard.js";

export default function GroceryOptions() {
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
    <div className="mt-28 w-[80%] mx-auto">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-2xl font-semibold font-serif">
          Shop groceries on Instamart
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
        className="flex flex-nowrap overflow-x-auto gap-7 scroll-smooth"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
        onScrollCapture={(e) => {
          e.target.style.scrollbarWidth = "none";
        }}
      >
        <style>
          {`
            div::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>

        {GroceryGrid.map((FoodData) => (
          <GroceryCard key={FoodData.id} FoodData={FoodData} />
        ))}
      </div>
    </div>
  );
}
