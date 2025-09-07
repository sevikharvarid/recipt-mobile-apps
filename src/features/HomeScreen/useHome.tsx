import IcLogo from '@assets/svg/ic_logo.svg';
import IcStore from '@assets/svg/ic_store.svg';
import { Header } from '@components/index';
import { useAsyncEffect, useDisclosure, useNavigate, useThemeContext } from '@states/hooks';
import { refreshUser, userRdx } from '@states/redux/auth/authSlice';
import { Functional } from '@utils/helpers';
import { createRecipeProgressDbService, getRecipesDbService, StorageService } from '@utils/services';
import { Recipe, RecipeProgress, User } from '@utils/services/database/db';
import dayjs from 'dayjs';
import { useLayoutEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import styles from './styles';


const useHome = () => {
  const user = useSelector(userRdx);
  const { navigation, navigateScreen, resetNavigate } = useNavigate();
  const { themeColors } = useThemeContext();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const {
    isVisible: isVisibleShowRecipe,
    show: showPopupRecipe,
    data: popupRecipeData,
    hide: hidePopupRecipe,
  } = useDisclosure<Recipe, Recipe>();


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
          iconLeft={<IcLogo style={styles.image} height={60} onPress={() => {
            StorageService.remove({key:'user'});
            resetNavigate('LoginScreen')
          }} />}
        />
      ),
    });
  }, []);

  const getRecipes = async () => {
    try {
      const recipes = await getRecipesDbService(user?.id);
      setRecipes(recipes)
    } catch (error) {
    }
  }

  useAsyncEffect(getRecipes, []);

  const onRecipeCardPress = async (recipe: Recipe) => {
    navigateScreen('DetailRecipeScreen', { id: recipe.id })
  }

  const onCookNow = async () => {
    try {
      if (popupRecipeData.recipe_progress?.status == 'Sedang Dimasak' || popupRecipeData.recipe_progress?.status == 'Selesai') {
        onRecipeCardPress(popupRecipeData)
        return;
      }
      // const user = await StorageService.getFromStorage<User>({ key: 'user' });
      const newRecipeProgress: RecipeProgress = {
        percentage: 0.1,
        latest_step: 0,
        recipe_id: popupRecipeData.id,
        user_id: user?.id,
        status: 'Sedang Dimasak',
        id: dayjs().unix().toString()
      };

      await createRecipeProgressDbService(newRecipeProgress, user as User);
      await refreshUser(user?.id ?? "");

      navigateScreen('DetailRecipeScreen', { id: popupRecipeData.id })

      await getRecipes();

    } catch (error) {
      console.log("🚀 ~ onCookNow ~ error:", error)
    }

  }

  const onViewRecipe = (recipe: Recipe) => {
    const recipeProgress = user?.recipe_progresses?.find((e) => e.recipe_id == recipe.id)
    const mappedRecipe: Recipe = {
      ...recipe,
      recipe_progress: recipeProgress,
    }
    showPopupRecipe(mappedRecipe);
  }

  const onRefreshing = async () => {
    setRefreshing(true);
    await Functional.delay(1000)
    await getRecipes();
    setRefreshing(false);
  }

  return { themeColors, isVisibleShowRecipe, showPopupRecipe, hidePopupRecipe, popupRecipeData, onRecipeCardPress, recipes, onCookNow, refreshing, onRefreshing, onViewRecipe, };
};
export default useHome;
