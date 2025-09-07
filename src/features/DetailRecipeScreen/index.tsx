import { Button } from '@components/Button';
import { MainText } from '@components/MainText';
import { MainView } from '@components/MainView';
import ModalWrapper from '@components/ModalWrapper';
import RenderImage from '@components/RenderImage';
import { Colors } from '@utils/constants';
import { Screen } from '@utils/helpers';
import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { FlatList, GestureHandlerRootView } from 'react-native-gesture-handler';
import PopupShowMarkProgress from './components/PopupShowMarkProgress';
import styles from './styles';
import useDetailRecipe from './useDetailRecipe';

const DetailRecipeScreen = () => {
  const { themeColors, recipeData, index, setIndex, scrollViewRef, handleScroll, isVisibleShowRecipe, hidePopupMarkProgress, popupMarkProgressData, onMarkProgress, onButtonTap } = useDetailRecipe();
  const handleIndicatorPress = (newIndex: number) => {
    setIndex(newIndex);
    scrollViewRef?.current?.scrollTo?.({
      x: newIndex * Screen.screenWidth,
      animated: true,
    });
  };
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: Colors.white }}>

      <ScrollView style={styles.container}>
        {recipeData && <ScrollView
          ref={scrollViewRef}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.wrapperImageContainer}
        >
          {recipeData?.steps.map((image, stepIndex) => (
            <View key={stepIndex}>
              <RenderImage
                imageUrl={image.image_url}
                height={styles.wrapperImageContainer.height}
                width={Screen.screenWidth}
                placeholder={<View style={{ height: styles.wrapperImageContainer.height, width: Screen.windowWidth }} />}
                resizeMode='contain'
              />

            </View>
          ))}
        </ScrollView>}
        {recipeData && <View style={styles.detailStepContainer}>
          <FlatList
            data={recipeData.steps}
            horizontal
            keyExtractor={(_, i) => i.toString()}
            renderItem={({ index: stepIndex }) => (
              <TouchableOpacity onPress={() => handleIndicatorPress(stepIndex)}>
                <View
                  style={[
                    styles.dot,
                    index === stepIndex ? styles.activeDot : styles.inactiveDot,
                  ]}
                />
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.dotContainer}
            showsHorizontalScrollIndicator={false}
          />
          <MainText fontSize={16} textAlign='justify'>{recipeData?.steps?.[index]?.step ?? ""}</MainText>
          <MainView marginVertical={4} />
          <Button action={onButtonTap} label={index != (recipeData?.steps?.length - 1) ? "Tandai" : 'Selesai Memasak'} width={Screen.screenWidth * 0.5} />
        </View>}
      </ScrollView>
      <ModalWrapper
        children={
          <PopupShowMarkProgress
            themeColors={themeColors}
            onClose={hidePopupMarkProgress}
            data={popupMarkProgressData}
            onSave={() => {
              hidePopupMarkProgress();
              setTimeout(onMarkProgress, 500);
            }}
          />
        }
        isVisible={isVisibleShowRecipe}
      />
    </GestureHandlerRootView >
  );
};

export { DetailRecipeScreen };
