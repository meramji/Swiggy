function FoodCard({ FoodData }) {
  return (
    <>
    <a href={FoodData?.action?.link}>
      <img
        className="w-40 h-49 object-cover"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/" +
          FoodData?.imageId
        }
      ></img>
      </a>
    </>
  );
}

export default FoodCard;