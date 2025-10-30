function Restinfo({ restdata }) {
  return (
    <>
      <div className="flex justify-between w-full mb-2 pb-9 border-b-2 border-gray-300 pt-8 ">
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
        <div className="w-[20%] relative">
          {"imageId" in restdata ? (
            <img
              className="w-full h-36 object-cover rounded-2xl"
              src={
                "https://media-assets.swiggy.com/swiggy/image/upload/" +
                restdata?.imageId
              }
            />
          ) : null}
          <button className="absolute bottom-1 left-18 rounded-xl text-green-500 px-8 py-2 text-xl font-semibold bg-white border-white shadow-md hover:bg-gray-300 hover:shadow-lg ">
            ADD
          </button>
        </div>
      </div>
    </>
  );
}

export default Restinfo;
