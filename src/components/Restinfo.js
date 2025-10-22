function Restinfo({ restdata }) {
  return (
    <>
      <div className="flex justify-between w-full">
        <div className="w-[70%]">
          <p>{restdata?.name}</p>
          <p>{"₹" + restdata?.defaultPrice/100}</p>
          <span>{restdata?.ratings?.aggregatedRating?.rating}</span>
          <span>
            {"(" + restdata?.ratings?.aggregatedRating?.ratingCountV2 + ")"}
          </span>
          <p>{restdata?.description}</p>
        </div>
        <div className="w-[20%] relative">
          <img
            className="w-full h-36 object-cover"
            src={
              "https://media-assets.swiggy.com/swiggy/image/upload/" +
              restdata?.imageId
            }
          />
          <button className="absolute bottom-0 left-0 text-green-500 px-4 py-2 bg-white">
            ADD
          </button>
        </div>
      </div>
    </>
  );
}

export default Restinfo;
