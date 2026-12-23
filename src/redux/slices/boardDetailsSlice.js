import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import trelloApi from "../../api/trello";

const initialState = {
  board: null,
  lists: [],
  cards: [],
  checklists: [],
  loading: false,
  error: null,
};

export const fetchBoardDetails = createAsyncThunk(
  "boardDetails/fetchBoardDetails",
  async (boardId) => {
    const [boardResponse, listsResponse, cardsResponse] = await Promise.all([
      trelloApi.get(`/boards/${boardId}`),
      trelloApi.get(`/boards/${boardId}/lists`),
      trelloApi.get(`/boards/${boardId}/cards`),
    ]);

    return {
      board: boardResponse.data,
      lists: listsResponse.data,
      cards: cardsResponse.data,
    };
  },
);

export const addList = createAsyncThunk(
  "boardDetails/addList",
  async ({ boardId, listName }) => {
    const response = await trelloApi.post(`/boards/${boardId}/lists`, {
      name: listName,
    });

    return response.data;
  },
);

export const deleteList = createAsyncThunk(
  "boardDetails/deleteList",
  async (listId) => {
    await trelloApi.put(`/lists/${listId}/closed`, {
      value: true,
    });

    return listId;
  },
);

export const addCard = createAsyncThunk(
  "boardDetails/addCard",
  async ({ listId, cardName }) => {
    const response = await trelloApi.post("/cards", {
      name: cardName,
      idList: listId,
    });

    return response.data;
  },
);

export const deleteCard = createAsyncThunk(
  "boardDetails/deleteCard",
  async (cardId) => {
    await trelloApi.delete(`/cards/${cardId}`);
    return cardId;
  },
);

export const updateCard = createAsyncThunk(
  "boardDetails/updateCard",
  async ({ cardId, name, desc }) => {
    const response = await trelloApi.put(`/cards/${cardId}`, null, {
      params: { name, desc },
    });

    return response.data;
  },
);

export const fetchChecklists = createAsyncThunk(
  "boardDetails/fetchChecklists",
  async (cardId) => {
    const response = await trelloApi.get(`/cards/${cardId}/checklists`);

    return response.data;
  },
);

export const addChecklist = createAsyncThunk(
  "boardDetails/addChecklist",
  async ({ cardId, checklistName }) => {
    const response = await trelloApi.post(`/cards/${cardId}/checklists`, {
      name: checklistName,
    });

    return response.data;
  },
);

export const deleteChecklist = createAsyncThunk(
  "boardDetails/deleteChecklist",
  async ({ checklistId }) => {
    await trelloApi.delete(`/checklists/${checklistId}`);

    return checklistId;
  },
);

export const addChecklistItem = createAsyncThunk(
  "boardDetails/addChecklistItem",
  async ({ checklistId, itemName }) => {
    const response = await trelloApi.post(
      `/checklists/${checklistId}/checkItems`,
      { name: itemName },
    );

    return {
      checklistId,
      item: response.data,
    };
  },
);

export const deleteChecklistItem = createAsyncThunk(
  "boardDetails/deleteChecklistItem",
  async ({ checklistId, itemId }) => {
    await trelloApi.delete(`/checklists/${checklistId}/checkItems/${itemId}`);

    return { checklistId, itemId };
  },
);

export const toggleChecklistItem = createAsyncThunk(
  "boardDetails/toggleChecklistItem",
  async ({ cardId, itemId, state }) => {
    const response = await trelloApi.put(
      `/cards/${cardId}/checkItem/${itemId}`,
      null,
      {
        params: { state },
      },
    );

    return response.data;
  },
);

export const boardDetailsSlice = createSlice({
  name: "boardDetails",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBoardDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBoardDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.board = action.payload.board;
        state.lists = action.payload.lists;
        state.cards = action.payload.cards;
      })
      .addCase(fetchBoardDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addList.fulfilled, (state, action) => {
        state.lists.push(action.payload);
      })
      .addCase(deleteList.fulfilled, (state, action) => {
        state.lists = state.lists.filter((list) => list.id !== action.payload);
      })
      .addCase(addCard.fulfilled, (state, action) => {
        state.cards.push(action.payload);
      })
      .addCase(deleteCard.fulfilled, (state, action) => {
        state.cards = state.cards.filter((card) => card.id !== action.payload);
      })
      .addCase(updateCard.fulfilled, (state, action) => {
        const updatedCard = action.payload;

        state.cards = state.cards.map((card) =>
          card.id === updatedCard.id ? updatedCard : card,
        );
      })
      .addCase(fetchChecklists.fulfilled, (state, action) => {
        state.checklists = action.payload;
      })
      .addCase(addChecklist.fulfilled, (state, action) => {
        state.checklists.push(action.payload);
      })
      .addCase(deleteChecklist.fulfilled, (state, action) => {
        state.checklists = state.checklists.filter(
          (checklist) => checklist.id !== action.payload,
        );
      })
      .addCase(addChecklistItem.fulfilled, (state, action) => {
        const { checklistId, item } = action.payload;

        const checklist = state.checklists.find(
          (checklist) => checklist.id === checklistId,
        );

        if (checklist) {
          checklist.checkItems.push(item);
        }
      })
      .addCase(deleteChecklistItem.fulfilled, (state, action) => {
        const { checklistId, itemId } = action.payload;

        const checklist = state.checklists.find(
          (checklist) => checklist.id === checklistId,
        );

        if (checklist) {
          checklist.checkItems = checklist.checkItems.filter(
            (item) => item.id !== itemId,
          );
        }
      })
      .addCase(toggleChecklistItem.fulfilled, (state, action) => {
        const updatedItem = action.payload;

        const checklist = state.checklists.find((checklist) =>
          checklist.checkItems.some((item) => item.id === updatedItem.id),
        );

        if (checklist) {
          checklist.checkItems = checklist.checkItems.map((item) =>
            item.id === updatedItem.id ? updatedItem : item,
          );
        }
      });
  },
});

export default boardDetailsSlice.reducer;
