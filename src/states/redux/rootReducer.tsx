import { combineReducers } from '@reduxjs/toolkit';
import authSliceReducer from './auth/authSlice';
import loadingIndicatorReducer from './loadingIndicator/loadingIndicatorSlice';

export const rootReducer = combineReducers({
  loadingIndicator: loadingIndicatorReducer,
  auth: authSliceReducer,
});
