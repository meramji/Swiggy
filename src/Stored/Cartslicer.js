// import { createSlice } from "@reduxjs/toolkit";

// const Cart = createSlice({
//   name: "cartslice",
//   initialState: {
//     items: [],
//     count: 0,
//   },
//   reducers: {
//     additems: (state, action) => {
//       state.items.push({ ...action.payload, quantity: 1 });
//       state.count++;
//     },
//     incrementitems: (state, action) => {
//       const element = state.items.find((item) => item.id === action.payload.id);
//       element.quantity += 1;
//       state.count++;
//     },
//     decrementitems: (state, action) => {
//       const element = state.items.find((item) => item.id === action.payload.id);
//       if (element.quantity > 1) {
//         element.quantity -= 1;
//       } else {
//         state.items = state.items.filter(
//           (item) => item.id != action.payload.id
//         );
//       }
//       state.count--;
//     },
//   },
// });

// export const { additems, incrementitems, decrementitems } = Cart.actions;
// export default Cart.reducer;



import { createSlice } from "@reduxjs/toolkit";

const getItemId = (item) => {
  return (
    item?.dish?.info?.id ||
    item?.id ||
    item?.bannerId ||
    item?.card?.info?.id ||
    `${item?.name || item?.title || item?.dish?.info?.name || "unknown"}_${
      item?.category || "general"
    }_${item?.defaultPrice ||
      item?.finalPrice ||
      item?.price ||
      item?.dish?.info?.price ||
      Math.random()}`
  );
};

const CartSlice = createSlice({
  name: "cartslice",
  initialState: {
    items: [],
    count: 0,
  },
  reducers: {
    additems: (state, action) => {
      const id = getItemId(action.payload);
      const existing = state.items.find((i) => getItemId(i) === id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1, _key: id });
      }
      state.count++;
    },

    incrementitems: (state, action) => {
      const id = getItemId(action.payload);
      const found = state.items.find((i) => getItemId(i) === id);
      if (found) {
        found.quantity += 1;
        state.count++;
      }
    },

    decrementitems: (state, action) => {
      const id = getItemId(action.payload);
      const found = state.items.find((i) => getItemId(i) === id);
      if (!found) return;

      if (found.quantity > 1) {
        found.quantity -= 1;
      } else {
        state.items = state.items.filter((i) => getItemId(i) !== id);
      }

      state.count--;
    },
  },
});

export const { additems, incrementitems, decrementitems } = CartSlice.actions;
export default CartSlice.reducer;
