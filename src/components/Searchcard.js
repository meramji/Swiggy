import Restinfo from "./Restinfo";

function Searchcard({ restdata, food }) {
  if (!restdata) return null;

  const searchText = food.trim().toLowerCase();
  if (searchText === "") return null;

  let allItems = [];

  if (restdata.categories) {
    restdata.categories.forEach((category) => {
      const items = category?.itemCards || [];
      allItems.push(...items);
    });
  } else if (restdata.itemCards) {
    allItems.push(...restdata.itemCards);
  }
  const filteredItems = allItems.filter((item) =>
    item?.card?.info?.name?.toLowerCase()?.includes(searchText)
  );

  if (filteredItems.length === 0) return null;

  return (
    <div className="mt-4 border-b border-gray-200 pb-2">
      <h2 className="text-2xl font-bold mb-2">{restdata.title}</h2>

      {filteredItems.map((item) => (
        <Restinfo key={item?.card?.info?.id} restdata={item?.card?.info} />
      ))}
    </div>
  );
}

export default Searchcard;