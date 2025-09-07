import { StorageService } from '@utils/services/storage';
import { Recipe, User } from '../db';
import { getUserByIdService } from './authService';
import { firebaseDb } from './firebaseService';


const getRecipesDbService = async (userId?: string) => {
  const recipes: Recipe[] = [];
  const [user, resRecipes] = await Promise.all([
    getUserByIdService(userId),
    firebaseDb().ref('recipes').once('value'),
  ]);
  const resRecipesJson: any = resRecipes.toJSON();
  for (var plainRecipe in resRecipesJson) {
    const recipe = resRecipesJson[plainRecipe];
    recipes.push({
      ...recipe,
      recipe_progress: user?.recipe_progresses?.find((e) => e.recipe_id == recipe.id)
    })
  }

  return recipes;
};

const createRecipeDbService = async (recipe: Recipe) => {
  // const db = await openDatabase();

  // await db?.executeSql(
  //   `INSERT INTO ${RecipeSchema.tableName} (${RecipeSchema.nameColumn}, ${RecipeSchema.cookTimeColumn}, ${RecipeSchema.thumbnailUrlColumn}) VALUES (?,?,?);`,
  //   [recipe.name, recipe.cook_time, recipe.thumbnail_url]
  // );

  // return { ...recipe };
}


const findRecipeByIdDbService = async (recipeId: string) => {
  // const db = await openDatabase();
  const [user, resRecipe] = await Promise.all([
    // db.executeSql(`select * from ${RecipeIngredientSchema.tableName} where ${RecipeIngredientSchema.recipeIdColumn} = "${recipeId}"`),
    // db.executeSql(`select * from ${RecipeStepSchema.tableName} where ${RecipeIngredientSchema.recipeIdColumn} = "${recipeId}"`),
    // db?.executeSql(RecipeSchema.findByIdSql(recipeId)),
    // db.executeSql(`select * from ${RecipeProgressSchema.tableName} where ${RecipeProgressSchema.recipeId} = "${recipeId}"`),
    StorageService.getFromStorage<User>({ key: 'user' }),
    firebaseDb().ref(`recipes/${recipeId}`).once('value'),
    // firebaseDb().ref(`recipe_progresses`).once('value')
  ]);

  const recipe = resRecipe.toJSON() as Recipe;
  // const recipeProgresses: any = resRecipeProgresses.toJSON();
  // let recipeProgress: RecipeProgress;


  // for (const plainProgress in recipeProgresses) {
  //   recipeProgress = recipeProgresses[plainProgress];
  //   if (recipeProgress?.user_id == user?.data.id && recipeProgress?.recipe_id == recipeId) {
  //     break;
  //   }

  // }


  // if (!existingRecipe || existingRecipe?.[0].rows.length === 0) {
  //   throw 'Recipe not found';
  // }
  // return {
  //   recipe.
  // }

  // return {
  //   ...existingRecipe?.[0].rows.item(0),
  //   steps: resSteps[0].rows.raw(),
  //   ingredients: resIngredients[0].rows.raw(),
  //   recipe_progress: resProgress[0].rows.raw().filter((progress: RecipeProgress) => progress.user_id == user?.data.id && (progress?.recipe_id ?? 0) == recipeId)?.[0]
  // } as Recipe
  // return existingRecipe?.[0].rows.item(0);
  // return {...recipe, recipe_progress} as Recipe;
  return recipe;
};


export { createRecipeDbService, findRecipeByIdDbService, getRecipesDbService };

