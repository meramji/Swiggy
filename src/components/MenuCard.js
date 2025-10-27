// import { useState } from "react";
// import Restinfo from "./Restinfo.js";
// import Topcard from "./Topcard.js";

// function MenuCard({ menuitems, foodselected }) {
//   const [isopen, setIsopen] = useState(true);

//   // if ("isVeg" in menuitems.carousel.dish.info) {
//   //   return (
//   //     <div className="w-full pt-5  pb-14   border-b-12 border-gray-300">
//   //       <p className="text-2xl font-bold font-serif mb-3">{menuitems.title}</p>
//   //       <div className="flex gap-5 overflow-x-auto  mt-4">
//   //         {menuitems.carousel.filter((food)=> "isVeg" in food.dish.info).map((item) => (
//   //           <Topcard key={item.bannerId} menuitems={item} />
//   //         ))}
//   //       </div>
//   //     </div>
//   //   );
//   // }

//   if ("carousel" in menuitems) {
//     return (
//       <div className="w-full pt-5  pb-14   border-b-12 border-gray-300">
//         <p className="text-2xl font-bold font-serif mb-3">{menuitems.title}</p>
//         <div className="flex gap-5 overflow-x-auto  mt-4">
//           {menuitems.carousel.map((item) => (
//             <Topcard key={item.bannerId} menuitems={item} />
//           ))}
//         </div>
//       </div>
//     );
//   }

//  if ("categories" in menuitems) {
//   // Filter categories based on foodselected
//   const filteredCategories = menuitems.categories
//     .map((cat) => {
//       // If no items, skip filtering
//       if (!cat.itemCards) return null;

//       // Filter inside each category
//       const filteredItems = cat.itemCards.filter((food) => {
//         const isVeg = "isVeg" in (food?.card?.info ?? {});

//         if (foodselected === "veg") return isVeg;
//         if (foodselected === "Nonveg") return !isVeg;
//         return true; // show all if nothing selected
//       });

//       // Return category only if it has matching items
//       if (filteredItems.length > 0) {
//         return { ...cat, itemCards: filteredItems };
//       }
//       return null;
//     })
//     .filter(Boolean); // remove empty/null categories

//   // If no categories match, hide this section
//   if (filteredCategories.length === 0) return null;

//   return (
//     <div className="w-full">
//       <p className="text-2xl font-serif font-bold pt-5">{menuitems.title}</p>
//       <div>
//         {filteredCategories.map((cat) => (
//           <MenuCard
//             key={cat.title}
//             menuitems={cat}
//             foodselected={foodselected}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }


//   if (!isopen) {
//     return (
//       <div className="w-full pt-5 border-b-12 border-gray-300">
//         <div className="flex justify-between">
//           <p className="text-2xl font-serif  font-bold mb-5">
//             {menuitems.title}
//           </p>
//           <button
//             className="text-3xl font-bold mr-20"
//             onClick={() => setIsopen(!isopen)}
//           >
//             {isopen ? "⌄" : "⌃"}
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (foodselected === "veg") {
//   const vegItems = menuitems?.itemCards?.filter(
//     (food) => "isVeg" in (food?.card?.info ?? {})
//   );

//   if (!vegItems || vegItems.length === 0) return null; 

//   return (
//     <div className="w-full pt-5">
//       <div className="flex justify-between">
//         <p className="text-2xl font-serif font-bold mb-5">
//           {menuitems.title}
//         </p>
//         <button
//           className="text-3xl mr-20 font-bold"
//           onClick={() => setIsopen(!isopen)}
//         >
//           {isopen ? "⌄" : "⌃"}
//         </button>
//       </div>
//       <div>
//         {vegItems.map((items) => (
//           <Restinfo
//             key={items?.card?.info?.id}
//             restdata={items?.card?.info}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }


//   if (foodselected === "Nonveg") {
//   const NonvegItems = menuitems?.itemCards?.filter(
//     (food) => !("isVeg" in (food?.card?.info ?? {}))
//   );

//   if (!NonvegItems || NonvegItems.length === 0) return null; 

//   return (
//     <div className="w-full pt-5">
//       <div className="flex justify-between">
//         <p className="text-2xl font-serif font-bold mb-5">
//           {menuitems.title}
//         </p>
//         <button
//           className="text-3xl mr-20 font-bold"
//           onClick={() => setIsopen(!isopen)}
//         >
//           {isopen ? "⌄" : "⌃"}
//         </button>
//       </div>
//       <div>
//         {NonvegItems.map((items) => (
//           <Restinfo
//             key={items?.card?.info?.id}
//             restdata={items?.card?.info}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }


//   return (
//     <>
//       <div className="w-full pt-5">
//         <div className="flex justify-between">
//           <p className="text-2xl font-serif  font-bold mb-5">
//             {menuitems.title}
//           </p>
//           <button
//             className="text-3xl mr-20 font-bold"
//             onClick={() => setIsopen(!isopen)}
//           >
//             {isopen ? "⌄" : "⌃"}
//           </button>
//         </div>
//         <div>
//           {menuitems?.itemCards?.map((items) => (
//             <Restinfo
//               key={items?.card?.info?.id}
//               restdata={items?.card?.info}
//             ></Restinfo>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }

// export default MenuCard;



import { useState } from "react";
import Restinfo from "./Restinfo.js";
import Topcard from "./Topcard.js";

function MenuCard({ menuitems, foodselected }) {
  const [isopen, setIsopen] = useState(true);



  if ("carousel" in menuitems) {
    const filteredCarousel = menuitems.carousel.filter((food) => {
      const isVeg = "isVeg" in (food?.dish?.info ?? {});
      if (foodselected === "veg") return isVeg;
      if (foodselected === "Nonveg") return !isVeg;
      return true;
    });

    if (!filteredCarousel.length) return null;

    return (
      <div className="w-full pt-5 pb-5">
        <p className="text-2xl font-bold font-serif mb-3">{menuitems.title}</p>
        <div className="flex gap-5 overflow-x-auto mt-4">
          {filteredCarousel.map((item) => (
            <Topcard key={item.bannerId} menuitems={item} />
          ))}
        </div>
        {!isopen && <div className="border-b-8 border-gray-300 mt-5"></div>}
      </div>
    );
  }

  if ("categories" in menuitems) {
    const visibleCategories = menuitems.categories
      .map((cat) => {
        const filteredItems = (cat.itemCards ?? []).filter((food) => {
          const isVeg = "isVeg" in (food?.card?.info ?? {});
          if (foodselected === "veg") return isVeg;
          if (foodselected === "Nonveg") return !isVeg;
          return true;
        });
        return filteredItems.length > 0 ? { ...cat, itemCards: filteredItems } : null;
      })
      .filter(Boolean);

    if (!visibleCategories.length) return null;

    return (
      <div className="w-full">
        <p className="text-2xl font-serif font-bold pt-5">{menuitems.title}</p>
        <div>
          {visibleCategories.map((cat) => (
            <MenuCard
              key={cat.title}
              menuitems={cat}
              foodselected={foodselected}
            />
          ))}
        </div>
      </div>
    );
  }

  if (foodselected === "veg") {
    const vegItems = menuitems?.itemCards?.filter(
      (food) => "isVeg" in (food?.card?.info ?? {})
    );

    if (!vegItems || vegItems.length === 0) return null;

    return (
      <div className="w-full pt-5">
        <div className="flex justify-between">
          <p className="text-2xl font-serif font-bold mb-5">
            {menuitems.title}
          </p>
          <button
            className="text-3xl mr-20 font-bold"
            onClick={() => setIsopen(!isopen)}
          >
            {isopen ? "⌄" : "⌃"}
          </button>
        </div>

        {isopen && (
          <div>
            {vegItems.map((items) => (
              <Restinfo
                key={items?.card?.info?.id}
                restdata={items?.card?.info}
              />
            ))}
          </div>
        )}

        {!isopen && <div className="border-b-8 border-gray-300 mt-5"></div>}
      </div>
    );
  }

  if (foodselected === "Nonveg") {
    const nonVegItems = menuitems?.itemCards?.filter(
      (food) => !("isVeg" in (food?.card?.info ?? {}))
    );

    if (!nonVegItems || nonVegItems.length === 0) return null;

    return (
      <div className="w-full pt-5">
        <div className="flex justify-between">
          <p className="text-2xl font-serif font-bold mb-5">
            {menuitems.title}
          </p>
          <button
            className="text-3xl mr-20 font-bold"
            onClick={() => setIsopen(!isopen)}
          >
            {isopen ? "⌄" : "⌃"}
          </button>
        </div>

        {isopen && (
          <div>
            {nonVegItems.map((items) => (
              <Restinfo
                key={items?.card?.info?.id}
                restdata={items?.card?.info}
              />
            ))}
          </div>
        )}

        {!isopen && <div className="border-b-8 border-gray-300 mt-5"></div>}
      </div>
    );
  }

  return (
    <div className="w-full pt-5">
      <div className="flex justify-between">
        <p className="text-2xl font-serif font-bold mb-5">{menuitems.title}</p>
        <button
          className="text-3xl mr-20 font-bold"
          onClick={() => setIsopen(!isopen)}
        >
          {isopen ? "⌄" : "⌃"}
        </button>
      </div>

      {isopen && (
        <div>
          {menuitems?.itemCards?.map((items) => (
            <Restinfo
              key={items?.card?.info?.id}
              restdata={items?.card?.info}
            />
          ))}
        </div>
      )}

      {!isopen && <div className="w-full border-b-[12px] border-gray-300 mt-5 mb-5"></div>}

    </div>
  );
}

export default MenuCard;
