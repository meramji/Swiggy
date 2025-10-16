import dineoutRestaurants from "../utils/Dineout.js";
import Dinecard from "./Dinecard.js";

function DineOptions() {
  return (
    <div className="text-3xl font-bold font-serif w-[95%] pl-33 mt-28 mb-24">
      <h1>Discover best restaurants on Dineout</h1>
      <div className="flex flex-nowrap overflow-x-auto mt-5 gap-4">
        {dineoutRestaurants.map((restdata) => (
          <Dinecard key={restdata?.info?.id} restdata={restdata}></Dinecard>
        ))}
      </div>
    </div>
  );
}

export default DineOptions;