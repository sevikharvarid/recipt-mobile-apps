import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { PayloadAction } from '@reduxjs/toolkit';
import { rootStore } from '@states/redux';
import { rootReducer } from '@states/redux/rootReducer';
import { User } from '@utils/services/database/db';



// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof rootReducer>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof rootStore.dispatch;

export type BaseState<T, E> = {
    loading?: boolean;
    error?: E;
    errorMessage?: string;
} & T


export interface LoadingIndicatorState {
    isLoading: boolean;
}

export type AuthState = BaseState<{
    isLoggedIn?: boolean;
    user?: Partial<User>;
}, FirebaseAuthTypes.NativeFirebaseAuthError>

export type BasePayload<T> = PayloadAction<{} & T>

export type SigninUser = Pick<User, 'email' | 'password'>;

export type UserPayload = BasePayload<Partial<User>>