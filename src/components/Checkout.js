import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { incrementitems, decrementitems } from "../Stored/Cartslicer";

const Checkout = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cartslice?.items || []);

  // Universal helper function
  const pick = (obj, keys, fallback = null) => {
    for (const key of keys) {
      const path = key.split(".");
      let value = obj;
      for (const part of path) {
        value = value?.[part];
        if (value === undefined || value === null) break;
      }
      if (value !== undefined && value !== null) return value;
    }
    return fallback;
  };

  // Extract name from any structure
  const getName = (item, index) =>
    pick(
      item,
      [
        "name", // For carousel
        "title", // For category titles
        "card.info.name", // For itemCard structure
        "card.card.title",
        "category",
      ],
      `Item ${index + 1}`
    );

  // Extract description
  const getDesc = (item) =>
    pick(
      item,
      ["description", "card.info.description", "card.card.description"],
      ""
    );

  const getImage = (item) => {
    // 🥇 Top Picks / Carousel images — they already contain imageId with full path
    if (item.imageId?.includes("FOOD_CATALOG/IMAGES")) {
      return `https://media-assets.swiggy.com/swiggy/image/upload/${item.imageId}`;
    }

    // 🍱 Other items (category, menu, cards)
    const id = pick(item, [
      "imageId",
      "cloudinaryImageId",
      "info.imageId",
      "card.info.imageId",
      "card.info.cloudinaryImageId",
      "card.card.imageId",
      "card.card.info.imageId",
      "dish.info.imageId",
      "dish.info.cloudinaryImageId",
    ]);

    if (!id) return "https://via.placeholder.com/100?text=Food";

    return `https://media-assets.swiggy.com/swiggy/image/upload/${id}`;
  };

  // ✅ Fixed: Extract price from any structure
  const getPrice = (item) => {
    const price = pick(
      item,
      [
        // 🥇 Top Picks / Carousel
        "finalPrice",
        "defaultPrice",
        "price",

        // 🍱 Category Items
        "info.price",
        "info.defaultPrice",
        "info.finalPrice",

        // 🍔 Dishes inside nested structures
        "dish.info.price",
        "dish.info.defaultPrice",
        "dish.info.finalPrice",

        // 🧾 Cards and Deep Nested Items
        "card.info.price",
        "card.info.defaultPrice",
        "card.info.finalPrice",
        "card.card.info.price",
        "card.card.info.defaultPrice",
        "card.card.info.finalPrice",
      ],
      0
    );

    return Number(price) || 0;
  };

  // Calculate total
  const total = cart.reduce(
    (acc, item) => acc + (getPrice(item) / 100) * (item.quantity || 1),
    0
  );

  if (cart.length === 0)
    return (
      <div className="mt-28 text-center">
        <h2 className="text-xl font-semibold text-gray-700">
          🛒 Your cart is empty.
        </h2>
      </div>
    );

  return (
    <div className="mt-28 max-w-5xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <div className="space-y-4">
        {cart.map((item, index) => {
          const name = getName(item, index);
          const desc = getDesc(item);
          const image = getImage(item);
          const price = getPrice(item);
          const quantity = item.quantity || 1;
          const totalPrice = (price / 100) * quantity;

          return (
            <div
              key={index}
              className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-[0_4px_10px_rgba(0,0,0,0.15)]"
            >
              <div className="flex items-center gap-4">
                <img
                  src={image}
                  alt={name}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div>
                  <h2 className="font-semibold text-lg">{name}</h2>
                  {desc && (
                    <p className="text-gray-500 text-sm line-clamp-2">{desc}</p>
                  )}
                  <p className="mt-1 font-medium text-green-600">
                    ₹{(price / 100).toFixed(2)} × {quantity} ={" "}
                    <span className="font-semibold text-black">
                      ₹{totalPrice.toFixed(2)}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  className="px-3 py-1 bg-gray-200 text-lg rounded-full"
                  onClick={() => dispatch(decrementitems(item))}
                >
                  −
                </button>
                <span className="text-lg font-semibold">{quantity}</span>
                <button
                  className="px-3 py-1 bg-gray-200 text-lg rounded-full"
                  onClick={() => dispatch(incrementitems(item))}
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total Section */}
      <div className="mt-8 p-4 bg-gray-50 rounded-2xl shadow">
        <div className="flex justify-between text-lg font-semibold">
          <span>Total:</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
        <button className="w-full mt-4 py-3 bg-green-600 text-white rounded-xl text-lg hover:bg-green-700 transition">
          Proceed to Pay
        </button>
      </div>
    </div>
  );
};

export default Checkout;
