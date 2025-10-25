import { useState } from "react";
import Restinfo from "./Restinfo.js";
import Topcard from "./Topcard.js";

function MenuCard({ menuitems }) {
  const [isopen, setIsopen] = useState(true);

  if ("carousel" in menuitems) {
    return (
      <div className="w-full pt-5  pb-14   border-b-12 border-gray-300">
        <p className="text-2xl font-bold font-serif mb-3">{menuitems.title}</p>
        <div className="flex gap-5 overflow-x-auto  mt-4">
          {menuitems.carousel.map((item) => (
            <Topcard key={item.bannerId} menuitems={item} />
          ))}
        </div>
      </div>
    );
  }

  if ("categories" in menuitems) {
    return (
      <div className="w-full">
        <p className="text-2xl font-serif  font-bold pt-5">{menuitems.title}</p>
        <div>
          {menuitems?.categories?.map((items) => (
            <MenuCard key={items?.title} menuitems={items}></MenuCard>
          ))}
        </div>
      </div>
    );
  }

  if (!isopen) {
    return (
      <div className="w-full pt-5 border-b-12 border-gray-300">
        <div className="flex justify-between">
          <p className="text-2xl font-serif  font-bold mb-5">
            {menuitems.title}
          </p>
          <button
            className="text-3xl font-bold mr-20"
            onClick={() => setIsopen(!isopen)}
          >
            {isopen ? "⌄" : "⌃"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="w-full pt-5">
        <div className="flex justify-between">
          <p className="text-2xl font-serif  font-bold mb-5">
            {menuitems.title}
          </p>
          <button
            className="text-3xl mr-20 font-bold"
            onClick={() => setIsopen(!isopen)}
          >
            {isopen ? "⌄" : "⌃"}
          </button>
        </div>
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
