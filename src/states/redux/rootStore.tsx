import { PayloadAction, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { AppDispatch, RootState } from '@type/redux';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { dismissLoadingAction, showLoadingAction } from './loadingIndicator/loadingIndicatorSlice';
import { rootMidleware } from './rootMiddleware';
import { rootReducer } from './rootReducer';

export const rootStore = configureStore({
  reducer: rootReducer,
  middleware: rootMidleware,
});

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const rdxDispatch = (action: PayloadAction<any>) => {
  return rootStore.dispatch(action);
};

setupListeners(rootStore.dispatch);

export const showLoading = () => {
  rdxDispatch(showLoadingAction());
};

export const dismissLoading = () => {
  rdxDispatch(dismissLoadingAction());
};
