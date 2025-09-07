import { useAsyncEffect, useNavigate, useThemeContext } from '@states/hooks';
import { dismissLoading, rdxDispatch, showLoading } from '@states/redux';
import { loginSuccess } from '@states/redux/auth/authSlice';
import { isLoadingRdx } from '@states/redux/loadingIndicator/loadingIndicatorSlice';
import { showErrorToast } from '@utils/helpers/utils';
import { firebaseAuth, firebaseDb, getUserByIdService, StorageService } from '@utils/services';
import { User } from '@utils/services/database/db';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';


const useLogin = () => {
  const { navigateScreen, resetNavigate } = useNavigate();
  const { themeColors } = useThemeContext();
  const isLoading = useSelector(isLoadingRdx);

  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<User>();

  useAsyncEffect(async () => {
    try {
      const userStorage = await StorageService.getFromStorage<User>({ key: 'user' });
      if (userStorage) {
        const user = await getUserByIdService(userStorage.data?.id)
        rdxDispatch(loginSuccess(user!));
        resetNavigate('HomeScreen')
        return;
      }
    } catch (error) {
      console.log("CEK ERROR ", error);
    }
  }, [])

  const onButtonLoginPressed = async () => {
    try {
      const userForm = getValues();
      showLoading();
      const userCredential = await firebaseAuth().signInWithEmailAndPassword(userForm.email, userForm.password);
      const userDb = (await firebaseDb().ref(`/users/${userCredential.user.uid}`).once('value')).toJSON()
      const mappedUser: Partial<User> = {
        ...userDb,
        email: userCredential.user.email ?? "",
        name: userCredential.user.displayName ?? "",
        id: userCredential.user.uid,
      }
      rdxDispatch(loginSuccess(mappedUser));
      StorageService.saveToStorage({ key: 'user', data: mappedUser })
      resetNavigate('HomeScreen')
    } catch (error: any) {
      showErrorToast(`${error}`)
    } finally {
      dismissLoading();
    }
  };

  const onButtonRegisterPressed = () => {
    navigateScreen('RegisterScreen');
  };

  return { isLoading, control, themeColors, handleSubmit, errors, onButtonLoginPressed, onButtonRegisterPressed };
};
export default useLogin;
