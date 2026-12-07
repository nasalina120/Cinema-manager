import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { directorsApi, getErrorMessage } from '../../api';

export const getDirectorsThunk = createAsyncThunk(
  'directors',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await directorsApi.getDirectors();
      return data;
    } catch (err) {
      return rejectWithValue(getErrorMessage(err));
    }
  }
);

const initialState = {
  directors: [],
  isFetching: false,
  error: null,
};

const directorsSlice = createSlice({
  initialState,
  name: 'directors',
  reducers: {},
  extraReducers: builder => {
    builder.addCase(getDirectorsThunk.pending, state => {
      state.isFetching = true;
      state.error = null;
    });
    builder.addCase(getDirectorsThunk.fulfilled, (state, { payload }) => {
      state.directors = payload;
      state.isFetching = false;
    });
    builder.addCase(getDirectorsThunk.rejected, (state, { payload }) => {
      state.isFetching = false;
      state.error = payload;
    });
  },
});

const { reducer } = directorsSlice;

export default reducer;
