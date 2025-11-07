import { useEffect, useState, useRef } from "react";
import Restcard from "./Restcard";
import Shimmer from "./Shimmer";
import FoodCard from "./FoodCards";
import Imagecards from "../utils/FoodData";
import { ChevronLeft, ChevronRight } from "lucide-react";

function Restaurant() {
  const [restdata, setrestdata] = useState([]);

  const scrollRef = useRef(null);

  useEffect(() => {
    async function fetchdata() {
      const proxyserver = "https://cors-anywhere.herokuapp.com/";
      const Swiggyapi =
        "https://www.swiggy.com/dapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=26.8373&lng=80.9165&carousel=true&third_party_vendor=1";
      const response = await fetch(proxyserver + Swiggyapi);
      const data = await response.json();
      console.log(data);
      setrestdata(
        data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants
      );
    }
    fetchdata();
  }, []);

  console.log(restdata);

  if (restdata.length == 0) {
    return <Shimmer></Shimmer>;
  }

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -400 : 400,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <div className="mt-17 w-full border-b-2 pb-12  border-gray-400">
        <div className="flex items-center justify-between mb-4 w-[80%] mx-auto">
          <h1 className="text-2xl font-bold ml-2">What’s on your mind?</h1>

          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-8 h-8 rounded-full bg-[#E8E8E8] flex items-center justify-center hover:bg-gray-300"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-8 h-8 rounded-full bg-[#E8E8E8] flex items-center justify-center hover:bg-gray-300"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="w-[80%] mx-auto flex flex-nowrap overflow-x-scroll scroll-smooth"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
          onScroll={(e) => {
            e.currentTarget.style.scrollbarWidth = "none";
          }}
        >
          <style>
            {`
      /* Hide scrollbar for Chrome, Safari, and Opera */
      div::-webkit-scrollbar {
        display: none;
      }
    `}
          </style>

          {Imagecards.map((FoodData) => (
            <div
              key={FoodData.id}
              className="flex-shrink-0 w-[180px] mx-1 scale-[0.95] hover:scale-100 transition-transform duration-200"
            >
              <FoodCard FoodData={FoodData} />
            </div>
          ))}
        </div>
      </div>

      <h2 className="text-2xl  font-bold ml-38  mt-19 ">
        Top restaurant chains in Lucknow
      </h2>
      <div className="flex flex-wrap w-[80%] mx-auto mt-6 mb-8 gap-5">
        {restdata.map((restinfo) => (
          <Restcard key={restinfo?.info?.id} restinfo={restinfo}></Restcard>
        ))}
      </div>
    </>
  );
}

export default Restaurant;
