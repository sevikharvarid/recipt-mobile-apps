import { createSlice } from '@reduxjs/toolkit';
import { AuthState, RootState, SigninUser, UserPayload } from '@type/redux';
import { showErrorToast } from '@utils/helpers/utils';
import { firebaseAuth, getUserByIdService, StorageService } from '@utils/services';
import { User } from '@utils/services/database/db';
import { rdxDispatch } from '../rootStore';

// Define the initial state using that type
const initialState: AuthState = {
  isLoggedIn: false,
  loading: false,
};

export const authSlice = createSlice({
  name: 'auth',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    loginStart(state) {
      state.loading = true;
      state.errorMessage = undefined;
    },
    loginSuccess(state, action: UserPayload) {
      state.loading = false;
      state.user = action.payload;
      state.isLoggedIn = true;
    },
    loginFailure(state, action) {
      state.loading = false;
      state.errorMessage = action.payload;
      state.isLoggedIn = false;
    },
    registerStart(state) {
      state.loading = true;
      state.errorMessage = undefined;
    },
    registerSuccess(state, action) {
      state.loading = false;
      state.user = action.payload;
    },
    registerFailure(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    logout(state) {
      state.user = undefined;
    },
  },
});

export const login = async (user: SigninUser) => {
  rdxDispatch(loginStart());
  try {
    const userCredential = await firebaseAuth().signInWithEmailAndPassword(user.email, user.password);
    const mappedUser: Partial<User> = {
      email: userCredential.user.email ?? "",
      name: userCredential.user.displayName ?? "",
      id: userCredential.user.uid,
    }
    rdxDispatch(loginSuccess(mappedUser));
  }
  catch (error: any) {
    showErrorToast(`login error : ${error?.message}`)
    throw error?.message;
  }
};

export const logoutUser = () => async () => {
  await firebaseAuth().signOut();
  rdxDispatch(logout());
};

export const refreshUser = async (userId: string) =>  {
  const user = await getUserByIdService(userId);
  if (!user) return;
  StorageService.saveToStorage({ key: 'user', data: user });
  rdxDispatch(loginSuccess(user))
}

export const register = async (user: User) => {
  rdxDispatch(registerStart());
  try {
    const userCredential = await firebaseAuth().createUserWithEmailAndPassword(user.email, user.password);
    await userCredential.user.updateProfile({ displayName: user.name });
    rdxDispatch(registerSuccess(userCredential.user));
  } catch (error: any) {
    throw error?.message;
  }
};


export const {
  loginStart,
  loginSuccess,
  loginFailure,
  registerStart,
  registerSuccess,
  registerFailure,
  logout,
} = authSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const isLoggedInRdx = (state: RootState) => state.auth.isLoggedIn;
export const userRdx = (state: RootState) => state.auth.user;
export const authRdx = (state: RootState) => state.auth;

export default authSlice.reducer;
