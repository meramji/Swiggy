// import { useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { additems, incrementitems, decrementitems } from "../Stored/Cartslicer";

// function Topcard({ menuitems }) {

//   const cartItems = useSelector((state) => state.cartslice);

//   const dispatch = useDispatch();

//   const itemInCart = cartItems.find(
//     (item) => item.dish?.info?.id === menuitems.dish?.info?.id
//   );

//   const handleAdd = () => {
//     dispatch(additems(menuitems));
//   };

//   const handleIncrement = () => {
//     dispatch(incrementitems(menuitems));
//   };

//   const handleDecrement = () => {
//     dispatch(decrementitems(menuitems));
//   };

//   return (
//     <div className="relative w-[356px] h-[402px] rounded-2xl  font-serif overflow-hidden shadow flex-shrink-0">
//       <img
//         className="w-full h-full object-cover"
//         src={
//           "https://media-assets.swiggy.com/swiggy/image/upload/" +
//           menuitems?.dish?.info?.imageId
//         }
//         alt={menuitems?.dish?.info?.name}
//       />

//       <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-70"></div>

//       <div className=" absolute inset-0 bg-opacity-50 px-2 py-1 text-white flex items-center">
//         <span className=" absolute top-3 left-3 font-semibold text-xl ">
//           {menuitems?.dish?.info?.name}
//         </span>
//         <span className="  absolute left-2 top-19 ">
//           {menuitems?.dish?.info?.description}
//         </span>
//         <span className=" absolute bottom-2 left-2 text-xl font-bold">
//           {"defaultPrice" in menuitems?.dish?.info
//             ? "₹" + menuitems?.dish?.info?.defaultPrice / 100
//             : "₹" + menuitems?.dish?.info?.price / 100}
//         </span>
//         {!itemInCart ? (
//           <button
//             className="absolute bottom-2 right-3 rounded-xl text-green-400 px-8 py-2 text-xl font-semibold bg-white border-white shadow-md hover:bg-gray-300 hover:shadow-lg"
//             onClick={handleAdd}
//           >
//             ADD
//           </button>
//         ) : (
//           <div className="absolute bottom-2 right-3 flex items-center gap-3 bg-white rounded-xl px-4 py-2 shadow-md">
//             <button
//               className="text-green-500 text-xl font-semibold px-2"
//               onClick={handleDecrement}
//             >
//               -
//             </button>
//             <span className="text-green-700 text-xl font-semibold">
//             {counter.quantity}
//             </span>
//             <button
//               className="text-green-500 text-xl font-semibold px-2"
//               onClick={handleIncrement}
//             >
//               +
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Topcard;

import { useSelector, useDispatch } from "react-redux";
import { additems, incrementitems, decrementitems } from "../Stored/Cartslicer";

function Topcard({ menuitems }) {
  const dispatch = useDispatch();

  // access the cart items array from Redux
  const cartItems = useSelector((state) => state.cartslice.items);

  // check if this menu item is already in the cart
  const itemInCart = cartItems.find(
    (item) => item.dish?.info?.id === menuitems.dish?.info?.id
  );

  // handlers for add / increment / decrement
  const handleAdd = () => {
    dispatch(additems(menuitems));
  };

  const handleIncrement = () => {
    dispatch(incrementitems(menuitems));
  };

  const handleDecrement = () => {
    dispatch(decrementitems(menuitems));
  };

  return (
    <div className="relative w-[356px] h-[402px] rounded-2xl font-serif overflow-hidden shadow flex-shrink-0">
      <img
        className="w-full h-full object-cover"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/" +
          menuitems?.dish?.info?.imageId
        }
        alt={menuitems?.dish?.info?.name}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-70"></div>

 
      <div className="absolute inset-0 bg-opacity-50 px-2 py-1 text-white flex items-center">
        <span className="absolute top-3 left-3 font-semibold text-xl">
          {menuitems?.dish?.info?.name}
        </span>
        <span className="absolute left-2 top-17 text-sm line-clamp-2">
          {menuitems?.dish?.info?.description}
        </span>
        <span className="absolute bottom-2 left-2 text-xl font-bold">
          {"defaultPrice" in menuitems?.dish?.info
            ? "₹" + menuitems?.dish?.info?.defaultPrice / 100
            : "₹" + menuitems?.dish?.info?.price / 100}
        </span>

        {!itemInCart ? (
          <button
            className="absolute bottom-2 right-3 rounded-xl text-green-500 px-8 py-2 text-xl font-semibold bg-white border-white shadow-md hover:bg-gray-200 hover:shadow-lg"
            onClick={handleAdd}
          >
            ADD
          </button>
        ) : (
          <div className="absolute bottom-2 right-3 flex items-center gap-3 bg-white rounded-xl px-4 py-2 shadow-md">
            <button
              className="text-green-600 text-xl font-semibold px-2"
              onClick={handleDecrement}
            >
              −
            </button>
            <span className="text-green-700 text-xl font-semibold">
              {itemInCart.quantity}
            </span>
            <button
              className="text-green-600 text-xl font-semibold px-2"
              onClick={handleIncrement}
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Topcard;


