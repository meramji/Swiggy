import { useState } from "react";

function Restinfo({ restdata }) {
  const [count, setcount] = useState(0);

  return (
    <>
      <div className="flex justify-between w-full mb-2 pb-9 border-b-2 border-gray-300 pt-8">
        <div className="w-[70%]">
          <p className=" text-xl font-semibold mb-1 text-shadow-gray-800">
            {restdata?.name}
          </p>
          <p className="text-xl">
            {"₹" +
              ("defaultPrice" in restdata
                ? restdata?.defaultPrice / 100
                : restdata.price / 100)}
          </p>
          <span className="text-green-700 font-bold">
            {restdata?.ratings?.aggregatedRating?.rating}
          </span>
          <span>
            {restdata?.ratings?.aggregatedRating?.ratingCountV2
              ? "(" + restdata.ratings.aggregatedRating.ratingCountV2 + ")"
              : ""}
          </span>
          <p>{restdata?.description}</p>
        </div>
        <div className="w-[20%]">
          <div className="relative w-full">
          {"imageId" in restdata ? (
            <img
              className="w-full h-36 object-cover rounded-2xl"
              src={
                "https://media-assets.swiggy.com/swiggy/image/upload/" +
                restdata?.imageId
              }
            />
          ) : null}
          {count === 0 ? (
            <button
              className="absolute bottom-1 left-18 rounded-xl text-green-500 px-8 py-2 text-xl font-semibold bg-white border-white shadow-md hover:bg-gray-300 hover:shadow-lg "
              onClick={() => setcount(1)}
            >
              ADD
            </button>
          ) : (
            <div className="flex gap-2 absolute bottom-0 left-18 rounded-xl text-green-500 px-8 py-2 text-xl font-semibold bg-white border-white shadow-md">
              <button  className="text-xl font-bold"onClick={() => setcount(count - 1)}>-</button>
              <span>{count}</span>
              <button onClick={() => setcount(count + 1)}>+</button>
            </div>
          )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Restinfo;
