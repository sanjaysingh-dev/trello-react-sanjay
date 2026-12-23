import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import trelloApi from "../../api/trello";

const initialState = {
  boards: [],
  loading: false,
  error: null,
};

export const fetchBoards = createAsyncThunk("boards/fetchBoards", async () => {
  const response = await trelloApi.get("/members/me/boards");
  return response.data;
});

const boardsSlice = createSlice({
  name: "boards",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBoards.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBoards.fulfilled, (state, action) => {
        state.loading = false;
        state.boards = action.payload;
      })
      .addCase(fetchBoards.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default boardsSlice.reducer;
