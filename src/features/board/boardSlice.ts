import { createSlice,} from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Shape } from "./types";

interface BoardState {
  shapes: Shape[];
}

const initialState: BoardState = {
  shapes: [],
};

const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    addShape: (state, action: PayloadAction<Shape>) => {
      state.shapes.push(action.payload);
    },
  },
});

export const { addShape } = boardSlice.actions;
export default boardSlice.reducer;