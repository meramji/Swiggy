import { useState } from "react";

function Topcard({ menuitems }) {
  const [count, setcount] = useState(0);

  return (
    <div className="relative w-[356px] h-[402px] rounded-2xl  font-serif overflow-hidden shadow flex-shrink-0">
      <img
        className="w-full h-full object-cover"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/" +
          menuitems?.dish?.info?.imageId
        }
        alt={menuitems?.dish?.info?.name}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-70"></div>

      <div className=" absolute inset-0 bg-opacity-50 px-2 py-1 text-white flex items-center">
        <span className=" absolute top-3 left-3 font-semibold text-xl ">
          {menuitems?.dish?.info?.name}
        </span>
        <span className="  absolute left-2 top-19 ">
          {menuitems?.dish?.info?.description}
        </span>
        <span className=" absolute bottom-2 left-2 text-xl font-bold">
          {"defaultPrice" in menuitems?.dish?.info
            ? "₹" + menuitems?.dish?.info?.defaultPrice / 100
            : "₹" + menuitems?.dish?.info?.price / 100}
        </span>
        {count === 0 ? (
          <button
            className="absolute bottom-2 right-3 rounded-xl text-green-400 px-8 py-2 text-xl font-semibold bg-white border-white shadow-md hover:bg-gray-300 hover:shadow-lg"
            onClick={() => setcount(1)}
          >
            ADD
          </button>
        ) : (
          <div className="absolute bottom-2 right-3 flex items-center gap-3 bg-white rounded-xl px-4 py-2 shadow-md">
            <button
              className="text-green-500 text-xl font-semibold px-2"
              onClick={() => setcount(count - 1)}
            >
              -
            </button>
            <span className="text-green-700 text-xl font-semibold">
              {count}
            </span>
            <button
              className="text-green-500 text-xl font-semibold px-2"
              onClick={() => setcount(count + 1)}
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Topcard;
