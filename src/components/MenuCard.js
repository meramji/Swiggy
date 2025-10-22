import Restinfo from "./Restinfo.js";

function MenuCard({ menuitems }) {
  if ("categories" in menuitems) {
    return (
      <div className="w-full">
        <p>{menuitems.title}</p>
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
      <div className="w-full">
        <p>{menuitems.title}</p>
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
