import { Link } from "react-router";

function Restcard({ restinfo }) {
  return (
    <Link to={"/city/lucknow/" + restinfo?.info?.id}>
      <div className="max-w-[280px] transform transition duration-200 hover:scale-95">
        <img
          className="w-70 h-45 object-cover rounded-xl"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            restinfo?.info?.cloudinaryImageId
          }
        ></img>
        <div className="w-[95%] mx-auto mt-3">
          <div className="font-bold  text-xl whitespace-nowrap overflow-hidden text-ellipsis">
            {restinfo?.info?.name}
          </div>
          <div className="flex gap-9">
            <span className="text-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                className="inline align-text-bottom mr-1"
                style={{ verticalAlign: "middle" }}
              >
                <circle cx="12" cy="12" r="12" fill="#15803d" />
                <path
                  d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.86L12 17.77l-6.18 3.23L7 14.14 2 9.27l7.1-1.01L12 2z"
                  fill="white"
                />
              </svg>
              {restinfo?.info?.avgRating}
            </span>
            <span className="text-lg font-semibold">
              {restinfo?.info?.sla?.slaString}
            </span>
          </div>
          <div className="text-gray-500 mt-1 whitespace-nowrap overflow-hidden text-ellipsis">
            {restinfo?.info?.cuisines.join(",")}
          </div>
          <div className="text-gray-500 mt-1 ">{restinfo?.info?.areaName}</div>
        </div>
      </div>
    </Link>
  );
}

export default Restcard;
