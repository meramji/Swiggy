import { createSlice } from "@reduxjs/toolkit";

const Cart = createSlice({
  name: "carslice",
  initialState: {
    items: [],
  },
  reducers: {
    additems: (state,action) => {

    },
    incrementitems: (state,action) => {
        
    },
    decrementitems: (state,action) => {

    },
  },
});

export const {additems,incrementitems,decrementitems} =Cart.actions;
export default Cart.reducer;