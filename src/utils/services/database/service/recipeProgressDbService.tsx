import { StorageService } from '@utils/services/storage';
import { RecipeProgress, User } from '../db';
import { openDatabase } from '../dbService';
import { RecipeProgressSchema } from '../schemas';
import { updateUserService } from './authService';

const getRecipeProgressByRecipeIdDbService = async (recipe_id: string, user_id?: number) => {
  const db = await openDatabase();
  const resRecipeProgress = await db?.executeSql(
    `SELECT * FROM ${RecipeProgressSchema.tableName} WHERE ${RecipeProgressSchema.recipeId} = ? AND ${RecipeProgressSchema.userId} = ?;`,
    [recipe_id, user_id]
  );

  return resRecipeProgress[0]?.rows.item(0) as RecipeProgress;
}


const createRecipeProgressDbService = async (recipeProgress: RecipeProgress, user: Partial<User>) => {
  user = {
    ...user,
    recipe_progresses: [...user.recipe_progresses ?? [], recipeProgress]
  }
  await updateUserService(user);

  return { ...recipeProgress };
}

const updateRecipeProgressDbService = async (recipeId: string, updateData: Partial<RecipeProgress>) => {
  const userStorage = await StorageService.getFromStorage<User>({ key: 'user' });
  if (!userStorage) return;
  const currentRecipeProgresses = userStorage?.data?.recipe_progresses ?? [];
  const updatedRecipeProgresses: RecipeProgress[] = [];
  for (const recipeProgress of currentRecipeProgresses) {
    if (recipeProgress?.id === recipeId) {
      updatedRecipeProgresses.push(updateData as RecipeProgress);
      continue;
    }
    updatedRecipeProgresses.push(recipeProgress);
  }

  await updateUserService({
    ...userStorage.data,
    recipe_progresses: updatedRecipeProgresses,
  })
  // // Open database connection
  // const db = await openDatabase();
  // // Build update query
  // let updateSql = `
  //   UPDATE ${RecipeProgressSchema.tableName}
  //   SET `;

  // // Dynamically build SET clause based on updateData keys
  // const updateParts = [];
  // for (const key in updateData) {
  //   if (key !== 'id') { // Avoid updating ID
  //     updateParts.push(`${key} = '${updateData[key as keyof RecipeProgress]}'`);
  //   }
  // }
  // updateSql += updateParts.join(', ');

  // // Add WHERE clause for user identification
  // updateSql += ` WHERE id = ${recipeId}`;

  // // Execute the update query
  // await db?.executeSql(updateSql);

  // console.log('Recipe Progress updated');
};

export { createRecipeProgressDbService, updateRecipeProgressDbService };

