import { createSlice } from '@reduxjs/toolkit';

export const messageSlice = createSlice({
  name: 'messageSlice',
  initialState: {
    type: '',
    text: '',
  },
  reducers: {
    setMessage: (state, action) => {
      state.type = action.payload.type;
      state.text = action.payload.text;
    },
    clearMessage: (state) => {
      state.type = '';
      state.text = '';
    },
  },
});

export const { setMessage, clearMessage } = messageSlice.actions;
export default messageSlice.reducer;
