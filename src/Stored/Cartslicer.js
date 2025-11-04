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

const Cart = createSlice({
  name: "cartslice",
  initialState: {
    items: [],
    count: 0,
  },
  reducers: {
    additems: (state, action) => {
      const id = action.payload.dish?.info?.id;

      // check if item already exists
      const existing = state.items.find(
        (item) => item.dish?.info?.id === id
      );

      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }

      state.count++;
    },

    incrementitems: (state, action) => {
      const id = action.payload.dish?.info?.id;
      const item = state.items.find(
        (item) => item.dish?.info?.id === id
      );

      if (item) {
        item.quantity += 1;
        state.count++;
      }
    },

    decrementitems: (state, action) => {
      const id = action.payload.dish?.info?.id;
      const item = state.items.find(
        (item) => item.dish?.info?.id === id
      );

      if (!item) return;

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        // remove item if quantity reaches 0
        state.items = state.items.filter(
          (x) => x.dish?.info?.id !== id
        );
      }

      state.count--;
    },
  },
});

export const { additems, incrementitems, decrementitems } = Cart.actions;
export default Cart.reducer;
