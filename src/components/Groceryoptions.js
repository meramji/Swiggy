import GroceryGrid from "../utils/Grocery.js";
import GroceryCard from "./Grocerycard.js";

function GroceryOptions() {
  return (
    <div className="mt-28">
      <h1 className="text-2xl font-semibold font-serif ml-35 mb-5">
        Shop groceries on Instamart
      </h1>
      <div className="w-[90%] container mx-auto flex flex-nowrap overflow-x-auto gap-7 pl-17">
        {GroceryGrid.map((FoodData) => (
          <GroceryCard key={FoodData.id} FoodData={FoodData}></GroceryCard>
        ))}
      </div>
    </div>
  );
}

export default GroceryOptions;
