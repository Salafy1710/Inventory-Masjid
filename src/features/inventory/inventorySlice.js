import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {
    addItem: (state, action) => {
      state.items.push({
        id: Date.now(),
        name: action.payload.name,
        quantity: action.payload.quantity,
      });
    },
  },
});

export const { addItem } = inventorySlice.actions;
export default inventorySlice.reducer;