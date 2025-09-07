import { createSlice } from '@reduxjs/toolkit';
import { LoadingIndicatorState, RootState } from '@type/redux';

// Define the initial state using that type
const initialState: LoadingIndicatorState = {
  isLoading: false,
};

export const loadingIndicatorSlice = createSlice({
  name: 'loadingIndicator',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    showLoadingAction: (state) => {
      state.isLoading = true;
    },
    dismissLoadingAction: (state) => {
      state.isLoading = false;
    },
  },
});

export const { dismissLoadingAction, showLoadingAction } =
  loadingIndicatorSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const isLoadingRdx = (state: RootState) => state.loadingIndicator.isLoading;

export default loadingIndicatorSlice.reducer;
