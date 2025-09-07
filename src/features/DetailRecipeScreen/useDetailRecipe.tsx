import IcStore from '@assets/svg/ic_store.svg';
import { Header } from '@components/index';
import { useAsyncEffect, useDisclosure, useNavigate, useThemeContext } from '@states/hooks';
import { refreshUser, userRdx } from '@states/redux/auth/authSlice';
import { DetailRecipeScreenParams } from '@type/screen';
import { Screen } from '@utils/helpers';
import { showErrorToast, showSuccessToast } from '@utils/helpers/utils';
import { findRecipeByIdDbService, updateRecipeProgressDbService } from '@utils/services';
import { Recipe, RecipeProgress } from '@utils/services/database/db';
import React, { useLayoutEffect, useState } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent, ScrollView } from 'react-native';
import { useSelector } from 'react-redux';
import styles from './styles';

const useDetailRecipe = () => {
  const user = useSelector(userRdx);
  const { navigation, getRouteParams, navigateScreen } = useNavigate<'DetailRecipeScreen'>();
  const [recipeData, setRecipeData] = useState<Recipe>();
  const { id } = getRouteParams<DetailRecipeScreenParams>();
  const {
    isVisible: isVisibleShowRecipe,
    show: showPopupMarkProgress,
    data: popupMarkProgressData,
    hide: hidePopupMarkProgress,
  } = useDisclosure<boolean, Recipe>();

  const { themeColors } = useThemeContext();
  const [index, setIndex] = React.useState<number>(0);
  const scrollViewRef = React.useRef<ScrollView>(null);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const finalIndex = Math.floor(contentOffsetX / Screen.screenWidth);
    setIndex(finalIndex);
  };


  useAsyncEffect(async () => {
    try {
      const recipe = await findRecipeByIdDbService(id || "0");
      const recipe_progress = user?.recipe_progresses?.find((e) => e.recipe_id == id);
      setRecipeData({ ...recipe, recipe_progress });
    } catch (error) {
      showErrorToast(`error fetching recipe ${error}`)
    }

  }, [])


  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      header: () => (
        <Header
          label={''}
          backgroundColor={themeColors.primary.base}
          colorLabel={themeColors.white}
          styleContainer={{ paddingVertical: 4 }}
          iconRight={
            <IcStore
              style={styles.image}
              height={60}
              onPress={() =>
                navigateScreen('MapViewScreen')}
            />
          }
        />
      ),
    });
  }, []);

  const onButtonTap = () => {
    showPopupMarkProgress();
  }

  const onMarkProgress = async () => {
    try {
      const steps = (recipeData?.steps ?? []);
      let updatedProgress: RecipeProgress = {
        ...recipeData?.recipe_progress,
        percentage: index == 0 ? 0.1 : ((index + 1) / steps.length),
        latest_step: index,
        status: index == (steps.length - 1) ? 'Selesai' : 'Sedang Dimasak',
      };

      await updateRecipeProgressDbService(updatedProgress.id ?? "0", updatedProgress);
      await refreshUser(user?.id ?? "");

      showSuccessToast("Success");
    } catch (error) {
      showErrorToast(`error marking progress ${error}`)
    }
  }

  return { themeColors, recipeData, index, setIndex, scrollViewRef, handleScroll, onMarkProgress, isVisibleShowRecipe, showPopupMarkProgress, hidePopupMarkProgress, popupMarkProgressData, onButtonTap };
};
export default useDetailRecipe;
