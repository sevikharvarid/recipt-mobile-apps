import { useNavigate, useThemeContext } from '@states/hooks';
import { dismissLoading, rdxDispatch, showLoading } from '@states/redux';
import { registerSuccess } from '@states/redux/auth/authSlice';
import { isLoadingRdx } from '@states/redux/loadingIndicator/loadingIndicatorSlice';
import { showErrorToast, showSuccessToast } from '@utils/helpers/utils';
import { firebaseAuth, firebaseDb } from '@utils/services';
import { User } from '@utils/services/database/db';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';


const useRegister = () => {
  const { popScreen } = useNavigate();
  const { themeColors } = useThemeContext();
  const isLoading = useSelector(isLoadingRdx);

  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<User>();

  const onButtonRegisterPressed = async () => {
    try {
      showLoading();
      const user = getValues();
      const userCredential = await firebaseAuth().createUserWithEmailAndPassword(user.email, user.password);
      await userCredential.user.updateProfile({ displayName: user.name });
      await firebaseDb().ref(`/users/${userCredential.user.uid}`).set({ "id": userCredential.user.uid, "name": user.name, "email": userCredential.user.email })
      rdxDispatch(registerSuccess(userCredential.user));
      showSuccessToast('Register successful');
      popScreen();
    } catch (error: any) {
      showErrorToast(`${error?.message}`)
    } finally {
      dismissLoading();
    }
  };

  return { control, themeColors, handleSubmit, errors, onButtonRegisterPressed, getValues, isLoading };
};
export default useRegister;
