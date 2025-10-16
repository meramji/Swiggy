function GroceryCard({ FoodData }) {
  return (
    <div className="flex-none font-bold text-center font-serif">
      <a href={FoodData?.action?.link}>
        <img
          className="w-40 h-49 object-cover"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            FoodData?.imageId
          }
        ></img>
      </a>
      <h2>{FoodData?.action?.text}</h2>
    </div>
  );
}

export default GroceryCard;
