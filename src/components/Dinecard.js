import { Star } from "lucide-react";

function Dinecard({ restdata }) {
  return (
    <div className="flex-none w-[360px] bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-[1.02] cursor-pointer">
      <a href={restdata.cta.link}>
  
        <div className="relative">
          <img
            className="h-[200px] w-full object-cover rounded-2xl"
            src={
              "https://media-assets.swiggy.com/swiggy/image/upload/" +
              restdata?.info?.mediaFiles[0]?.url
            }
            alt={restdata?.info?.name}
          />
          <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/90 via-black/40 to-transparent rounded-b-2xl"></div>

  
          <p className="absolute left-3 bottom-3 text-lg font-semibold text-white tracking-wide drop-shadow-md">
            {restdata?.info?.name}
          </p>


          <div className="absolute right-3 bottom-3 flex items-center gap-1 bg-transparent">
            <div className="flex items-center justify-center w-5 h-5 bg-[#0A9D48] rounded-full">
              <Star className="w-3.5 h-3.5 text-white fill-white" />
            </div>
            <p className="text-sm font-semibold text-white drop-shadow-sm">
              {restdata?.info?.rating?.value || "4.1"}
            </p>
          </div>
        </div>

    
        <div className="px-3 py-3">

          <div className="flex justify-between items-center text-gray-700 text-sm font-medium">
            <h1 className="truncate max-w-[200px] text-gray-600">
              {restdata?.info?.cuisines}
            </h1>
            <h1 className="text-gray-800 font-semibold">
              {restdata?.info?.costForTwo}
            </h1>
          </div>

    
          <div className="flex justify-between items-center text-gray-500 text-sm mt-1">
            <h1>{restdata?.info?.locality}</h1>
            <h1>{restdata?.info?.locationInfo?.distanceString}</h1>
          </div>

          <div className="mt-4 space-y-2">

            <div className="bg-[#0A9D48] text-white rounded-xl px-3 py-2 text-sm font-medium flex justify-between items-center">
              <div className="flex items-center gap-2">
                <img
                  src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/dineout/rx-card/OFFER.png"
                  alt="offer"
                  className="w-5 h-5"
                />
                <span>Flat 20% off on pre-booking</span>
              </div>
              <span className="font-semibold">+2 more</span>
            </div>

            <div className="bg-[#C6F3D2] text-[#0A9D48] rounded-xl px-3 py-2 text-sm font-medium">
              Up to 10% off with bank offers
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}

export default Dinecard;
