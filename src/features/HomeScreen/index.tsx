import { MainView } from '@components/MainView';
import ModalWrapper from '@components/ModalWrapper';
import React from 'react';
import { RefreshControl, ScrollView } from 'react-native';
import Footer from './components/Footer';
import PopupShowRecipe from './components/PopupShowRecipe';
import RecipeList from './components/RecipeList';
import useHome from './useHome';




const HomeScreen = () => {
  const { themeColors, hidePopupRecipe, popupRecipeData, onRecipeCardPress, isVisibleShowRecipe, recipes, onCookNow, refreshing, onRefreshing, onViewRecipe } = useHome();
  return (
    <MainView backgroundColor={themeColors.screen.background} flex={1}>
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefreshing}
          />
        }
        style={{ flex: 1, backgroundColor: '#fff' }}>
        {/* Header */}
        {/* <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#FFA500' }}>
        <View style={{ flex: 1, marginLeft: 16, flexDirection: 'row', alignItems: 'center' }}>
          <TextInput placeholder="Search..." style={{ flex: 1, backgroundColor: '#fff', padding: 8, borderRadius: 4 }} />
          <TouchableOpacity>
          </TouchableOpacity>
        </View>
      </View> */}

        {/* Recipe Cards */}
        <RecipeList recipes={recipes} onCardPress={onRecipeCardPress} onShowRecipe={onViewRecipe} />

        {/* Footer */}
        <Footer />
      </ScrollView>
      <ModalWrapper
        children={
          <PopupShowRecipe
            themeColors={themeColors}
            onClose={hidePopupRecipe}
            data={popupRecipeData}
            onSave={() => {
              hidePopupRecipe();
              setTimeout(onCookNow, 500);
            }}
          />
        }
        isVisible={isVisibleShowRecipe}
      />
    </MainView>
  );
};

export { HomeScreen };

