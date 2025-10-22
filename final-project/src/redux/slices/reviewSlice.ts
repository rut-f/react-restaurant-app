import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ReviewModel } from '../../models/ReviewModel';

const initialState: ReviewModel[] = [];

export const reviewSlice = createSlice({
  name: 'review',
  initialState,
  reducers: {
    addReview: (state, action: PayloadAction<ReviewModel>) => {
      state.push(action.payload);
    },
    deleteReview: (state, action: PayloadAction<number>) => {
      return state.filter(review => review.id !== action.payload);
    },
    setReviews: (state, action: PayloadAction<ReviewModel[]>) => {
      return action.payload;
    }
  },
});

export const { addReview, deleteReview, setReviews } = reviewSlice.actions;
export default reviewSlice.reducer;
