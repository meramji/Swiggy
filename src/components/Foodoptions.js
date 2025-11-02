import Imagecards from "../utils/FoodData";
import FoodCard from "./FoodCards";

function FoodOptions() {
  return (
    <div className="mt-28">
      <h1 className="text-2xl font-semibold font-serif ml-35 mb-5">
        Order our best food options
      </h1>
      <div className="w-[90%] container mx-auto flex flex-wrap gap-3 pl-17">
        {Imagecards.map((FoodData) => (
          <FoodCard key={FoodData.id} FoodData={FoodData}></FoodCard>
        ))}
      </div>
    </div>
  );
}
export default FoodOptions;
  