import { useState } from "react";
import { additems, incrementitems, decrementitems } from "../Stored/Cartslicer";
import { useDispatch, useSelector } from "react-redux";

function Restinfo({ restdata }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cartslice.items);

  const element = items.find((item) => item.id === restdata.id);
  const count = element ? element.quantity : 0;

  function handleadditems() {
    dispatch(additems(restdata));
  }

  function handleincrementitems() {
    dispatch(incrementitems(restdata));
  }

  function handledecrementitems() {
    dispatch(decrementitems(restdata));
  }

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
            {restdata?.ratings?.aggregatedRating?.rating ? (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 48 48"
                  width={18}
                  height={34}
                  className="fill-green-500 inline-block drop-shadow-lg"
                >
                  <polygon
                    points="24,4 29.5,17.5 44,18.5 32,28 35,42 24,34 13,42 16,28 4,18.5 18.5,17.5"
                    transform="translate(0,-3)"
                  />
                </svg>
                {restdata?.ratings?.aggregatedRating?.rating}
              </>
            ) : null}
          </span>
          <span>
            {restdata?.ratings?.aggregatedRating?.ratingCountV2
              ? "(" + restdata.ratings.aggregatedRating.ratingCountV2 + ")"
              : ""}
          </span>
          <p>{restdata?.description}</p>
        </div>
        <div className="w-[20%]">
          <div className="relative w-full overflow-visible">
            {"imageId" in restdata ? (
              <img
                className="w-full h-36 object-cover rounded-2xl"
                src={
                  "https://media-assets.swiggy.com/swiggy/image/upload/" +
                  restdata?.imageId
                }
              />
            ) : null}
            {"imageId" in restdata ? (
              <>
                {count === 0 ? (
                  <button
                    className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-xl text-green-600 px-6 py-1.5 text-xl font-semibold bg-white border border-gray-300 shadow hover:bg-gray-100"
                    onClick={handleadditems}
                  >
                    ADD
                  </button>
                ) : (
                  <div className="flex items-center absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-xl text-green-600 px-4 py-1 bg-white border border-gray-300 shadow">
                    <button
                      className="text-xl font-bold pr-2"
                      onClick={handledecrementitems}
                    >
                      -
                    </button>
                    <span className="px-2 text-2xl">{count}</span>
                    <button
                      className="text-xl font-bold pl-2"
                      onClick={handleincrementitems}
                    >
                      +
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="mt-18 ml-19">
                {count === 0 ? (
                  <button
                    className="rounded-xl text-green-600 px-6 py-1.5 text-xl font-semibold bg-white border border-gray-300 shadow hover:bg-gray-200"
                    onClick={handleadditems}
                  >
                    ADD
                  </button>
                ) : (
                  <div className="flex items-center rounded-xl text-green-600 px-4 py-1 bg-white border border-gray-300 shadow w-26">
                    <button
                      className="text-xl font-bold pr-2"
                      onClick={handledecrementitems}
                    >
                      -
                    </button>
                    <span className="px-2 text-2xl ">{count}</span>
                    <button
                      className="text-xl font-bold pl-2"
                      onClick={handleincrementitems}
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Restinfo;
