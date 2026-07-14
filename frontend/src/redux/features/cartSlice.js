import { createSlice } from "@reduxjs/toolkit";


export const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: [] || JSON.parse(localStorage.getItem("cart")) || [],
  },
  reducers: {
    add: (state, action) => {
        const item = state.cartItems.find((item) => item._id == action.payload._id);

        if (item) {
            item.quantity += 1;
        } else {    
      state.cartItems.push({ ...action.payload, quantity: 1 });
      localStorage.setItem("cart", JSON.stringify(state.cartItems));
    }
    },

    remove: (state, action) => {
      state.cartItems = state.cartItems.filter((item) => item._id !== action.payload);
      localStorage.setItem("cart", JSON.stringify(state.cartItems));
    }
  }
});

export const { add, remove } = cartSlice.actions;

export default cartSlice.reducer;
