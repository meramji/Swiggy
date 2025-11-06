import { useParams } from "react-router";
import { useState, useEffect } from "react";
import MenuCard from "./MenuCard";
import { Link } from "react-router";
import Shimmerinfo from "./Shimmerinfo.js";

function Restaurantmenu() {
  let { id } = useParams();

  const [selected, Setselected] = useState(null);
  const [restdata, setrestdata] = useState([]);
  const [restinfo, setrestinfo] = useState(null);

  useEffect(() => {
    async function fetchdata() {
      const proxyserver = "https://cors-anywhere.herokuapp.com/";
      const Swiggyapi = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=26.8324151&lng=80.92915119999999&restaurantId=${id}`;
      const response = await fetch(proxyserver + Swiggyapi);
      const data = await response.json();

      const info = data?.data?.cards?.find(
        (c) => c?.card?.card?.info
      )?.card?.card?.info;
      setrestinfo(info);

      const tempData =
        data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards ?? [];
      const filterdata = tempData.filter(
        (items) => "title" in items?.card?.card
      );
      setrestdata(filterdata);
    }
    fetchdata();
  }, []);

  if (restdata.length == 0) {
    return <Shimmerinfo></Shimmerinfo>;
  }

  return (
    <div>
      {restinfo && (
        <div className="w-[80%] mx-auto mt-10 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            {restinfo?.name || "Restaurant"}
          </h1>
          <div className="bg-white rounded-[25px] border border-gray-200 shadow-md p-7">

            <div className="flex items-center gap-2 text-[15px] text-gray-800 mb-4">
              <div className="flex items-center gap-1">
                <div className="w-6 h-6 flex items-center justify-center bg-[#1BA672] rounded-full text-white text-sm font-bold">
                  ★
                </div>
                <span className="font-semibold">
                  {restinfo?.avgRating} ({restinfo?.totalRatingsString})
                </span>
              </div>
              <span className="text-gray-400">•</span>
              <span className="font-semibold">
                {restinfo?.costForTwoMessage}
              </span>
            </div>

  
            <p className="text-[#FF5200] font-semibold underline decoration-[#FF5200] cursor-pointer mb-4 text-[15px]">
              {restinfo?.cuisines?.join(", ")}
            </p>


            <div className="flex items-start gap-3 text-gray-700 text-[15px]">
              <div className="flex flex-col items-center pt-1">
                <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                <div className="w-[1.5px] h-8 bg-gray-300 my-0.5"></div>
                <div className="w-2 h-2 rounded-full bg-gray-400"></div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold">Outlet</span>
                  <span className="text-gray-600">
                    {restinfo?.areaName || "Hazratganj"}
                  </span>
                  <svg
                    className="w-3 h-3 text-orange-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="font-semibold">
                  {restinfo?.sla?.deliveryTime || "35-40"} mins
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="w-[80%] mx-auto mb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-bold text-gray-900">Deals for you</h2>
          <div className="flex gap-3">
            <button className="w-9 h-9 rounded-full bg-[#E8E8E8] flex items-center justify-center hover:bg-gray-300">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button className="w-9 h-9 rounded-full bg-[#E8E8E8] flex items-center justify-center hover:bg-gray-300">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex gap-4 overflow-x-auto scrollbar-hide">

          <div className="flex-shrink-0 border border-gray-300 rounded-[20px] p-4 w-[360px] bg-white hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 flex-shrink-0">
                <svg viewBox="0 0 48 48" className="w-full h-full">
                  <path
                    d="M41.4 17.2L24 8L6.6 17.2v10.4c0 10.8 7.5 20.9 17.4 23.2 9.9-2.3 17.4-12.4 17.4-23.2V17.2z"
                    fill="#F07E3C"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-white text-[7px] font-bold leading-tight">
                    DEAL
                  </span>
                  <span className="text-white text-[7px] font-bold leading-tight">
                    OF DAY
                  </span>
                </div>
              </div>
              <div>
                <p className="font-bold text-[17px] text-gray-900 leading-tight mb-1">
                  Items At ₹59
                </p>
                <p className="text-[#93959F] text-xs font-medium">
                  ON SELECT ITEMS |
                </p>
              </div>
            </div>
          </div>

          <div className="flex-shrink-0 border border-gray-300 rounded-[20px] p-4 w-[360px] bg-white hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 48 48" className="w-full h-full">
                  <path
                    d="M41.4 17.2L24 8L6.6 17.2v10.4c0 10.8 7.5 20.9 17.4 23.2 9.9-2.3 17.4-12.4 17.4-23.2V17.2z"
                    fill="#F07E3C"
                  />
                  <text
                    x="24"
                    y="30"
                    textAnchor="middle"
                    fill="white"
                    fontSize="20"
                    fontWeight="bold"
                  >
                    %
                  </text>
                </svg>
              </div>
              <div>
                <p className="font-bold text-[17px] text-gray-900 leading-tight mb-1">
                  Flat 50% Off
                </p>
                <p className="text-[#93959F] text-xs font-medium">
                  NO CODE REQUIRED
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-[80%] mx-auto mt-8">
        <p className="text-xl ml-145">MENU</p>
        <Link to={`/city/lucknow/${id}/search`}>
          <div className="w-full text-center py-2 bg-gray-200 text-xl rounded-2xl">
            Search for dishes
          </div>
        </Link>
      </div>

      <div className="w-[80%] mt-8 mb-4 ml-38">
        <button
          className={`text-base xl py-2 px-7 mr-3  border-2 rounded-4xl ${
            selected === "veg" ? "bg-green-500 text-white" : "bg-gray-400"
          }`}
          onClick={() => Setselected(selected === "veg" ? null : "veg")}
        >
          Veg
        </button>
        <button
          className={`text-base py-2 px-3 mr-2 border-2 rounded-4xl  ${
            selected === "Nonveg" ? "bg-red-700 text-white" : "bg-gray-400"
          }`}
          onClick={() => Setselected(selected === "Nonveg" ? null : "Nonveg")}
        >
          Non-veg
        </button>
      </div>

      <div className="w-[80%] mx-auto mt-3 ">
        {restdata.map((menuitems) => (
          <MenuCard
            key={menuitems?.card?.card?.title}
            menuitems={menuitems?.card?.card}
            foodselected={selected}
          ></MenuCard>
        ))}
      </div>
    </div>
  );
}

export default Restaurantmenu;
