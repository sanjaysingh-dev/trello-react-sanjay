import { configureStore } from "@reduxjs/toolkit";
import boardsReducer from "./slices/boardsSlice";
import boardDetailsReducer from "./slices/boardDetailsSlice";

export const store = configureStore({
  reducer: { boards: boardsReducer, boardDetails: boardDetailsReducer },
});
