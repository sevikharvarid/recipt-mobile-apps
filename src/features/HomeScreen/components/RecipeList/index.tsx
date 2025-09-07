import { MainView } from '@components/MainView';
import RenderImage from '@components/RenderImage';
import { Recipe } from '@utils/services/database/db';
import React, { FC } from 'react';
import { Pressable, Text, View } from 'react-native';
import styles from './styles';


type Props = {
  recipes: Recipe[];
  onShowRecipe?: CallBackWithParams<void, any>;
  onCardPress?: CallBackWithParams<void, any>;
};

const RecipeList: FC<Props> = ({ recipes, onCardPress, onShowRecipe }) => {

  return (
    <MainView style={styles.container}>
      <View >
        {recipes.map((recipe, index) => {
          return (
            <Pressable onPress={() => onCardPress?.(recipe)} key={index} style={styles.card}>
              <RenderImage
                onPress={() => onCardPress?.(recipe)}
                imageStyle={{ width: '100%', height: 120, borderTopLeftRadius: 8, borderTopRightRadius: 8 }}
                resizeMode='cover'
                imageUrl={recipe.thumbnail_url} />
              <MainView paddingHorizontal={12} paddingVertical={12}>
                <MainView flexDirection='row' alignItems='center' justifyContent='space-between'>
                  <Text style={styles.title}>{recipe.name}</Text>
                  <Text style={[styles.status,
                  recipe.recipe_progress?.status == 'Sedang Dimasak' ?
                    styles.cookingStatus : recipe.recipe_progress?.status == 'Selesai' ?
                      styles.cookedStatus : styles.uncookStatus]}>
                    {recipe.recipe_progress?.status ?? "Belum Dimulai"}
                  </Text>
                </MainView>
                <Text style={styles.description}>Lorem ipsum is simply dummy text of the printing and type setting industry.</Text>
                <MainView flexDirection='row' alignItems='center' justifyContent='space-between'>
                  <Pressable onPress={() => onShowRecipe?.(recipe)}>
                    <Text style={styles.viewRecipe}>VIEW RECIPE</Text>
                  </Pressable>
                  <Text style={styles.time}>{recipe.cook_time}</Text>
                </MainView>
              </MainView>
            </Pressable>
          );
        })}
      </View>
    </MainView>
  );
};


export default RecipeList;
