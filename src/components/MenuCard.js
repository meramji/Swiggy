import Restinfo from "./Restinfo.js";

function MenuCard({ menuitems }) {
  if ("categories" in menuitems) {
    return (
      <div className="w-full">
        <p className="text-xl font-serif  font-bold">{menuitems.title}</p>
        <div>
          {menuitems?.categories?.map((items) => (
            <MenuCard key={items?.title} menuitems={items}></MenuCard>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="w-full pt-5">
        <p className="text-2xl font-serif  font-bold mb-5">{menuitems.title}</p>
        <div>
          {menuitems?.itemCards?.map((items) => (
            <Restinfo
              key={items?.card?.info?.id}
              restdata={items?.card?.info}
            ></Restinfo>
          ))}
        </div>
      </div>
    </>
  );
}

export default MenuCard;
