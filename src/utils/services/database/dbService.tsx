// Database.ts
import { DEBUG, enablePromise, SQLiteDatabase, openDatabase as sqlOpenDatabase } from 'react-native-sqlite-storage';
import { RecipeIngredient, RecipeStep } from './db';
import { recipes } from './exampleData';
import { RecipeIngredientSchema, RecipeProgressSchema, RecipeSchema, RecipeStepSchema, UserSchema } from './schemas';
import { getRecipesDbService } from './service';

const databaseName = 'recipe.sqlite';

let dbService: SQLiteDatabase | undefined;
// DEBUG(true);
enablePromise(true);

async function openDatabase(): Promise<SQLiteDatabase> {
    if (dbService) { return dbService; }


    dbService = await sqlOpenDatabase(
        {
            name: databaseName,
            location: 'default',
        },
        () => console.log('success'),
        (err) => console.log('error opening database', err)
    );

    await Promise.all([
        dbService.executeSql(UserSchema.createTableSql()),
        dbService.executeSql(RecipeSchema.createTableSql()),
        dbService.executeSql(RecipeStepSchema.createTableSql()),
        dbService.executeSql(RecipeIngredientSchema.createTableSql()),
        dbService.executeSql(RecipeProgressSchema.createTableSql()),
    ])

    return dbService;
    // return [];
}

const createTableAndInsertExampleData = async () => {
    // const dbService = await openDatabase();
    // // await Functional.delay(1000);
    // // await deleteRecipesDbService();

    // // Function to check if a recipe exists
    // async function recipeExists(recipeName: string, tx: SQLiteDatabase) {
    //     try {
    //         const resCount = await dbService.executeSql(
    //             `SELECT COUNT(*) AS count FROM ${RecipeSchema.tableName} WHERE ${RecipeSchema.nameColumn} = ?`,
    //             [recipeName],
    //         );
    //         return resCount[0].rows.item(0).count > 0;
    //     } catch (error) {
    //         return false
    //     }
    // }

    // async function insertOrUpdate(tableName: string, columns: string[], values: any[], tx: SQLiteDatabase) {
    //     const query = `INSERT OR REPLACE INTO ${tableName}(${columns.join(',')}) VALUES(${values.map(() => '?').join(',')})`;
    //     dbService.executeSql(query, values, () => console.log('inserted/updated'), (err) => console.log('error inserting/updating', err));
    // }

    // // Usage for ingredients:
    // async function insertOrUpdateIngredients(recipeId: number, ingredients: RecipeIngredient[], tx: SQLiteDatabase) {
    //     ingredients.forEach(ingredient => {
    //         insertOrUpdate(
    //             RecipeIngredientSchema.tableName,
    //             [RecipeIngredientSchema.recipeIdColumn, RecipeIngredientSchema.ingredientColumn],
    //             [recipeId, ingredient.ingredient],
    //             tx
    //         );
    //     });
    // }

    // // Usage for steps:
    // async function insertOrUpdateSteps(recipeId: number, steps: RecipeStep[], tx: SQLiteDatabase) {
    //     steps.forEach(step => {
    //         insertOrUpdate(
    //             RecipeStepSchema.tableName,
    //             [RecipeStepSchema.recipeIdColumn, RecipeStepSchema.stepColumn, RecipeStepSchema.imageUrlColumn],
    //             [recipeId, step.step, step.image_url],
    //             tx
    //         );
    //     });
    // }


    // // Loop through each recipe and insert or update
    // for (const recipe of recipes) {
    //     const existRecipe = await recipeExists(recipe.name, dbService);
    //     if (existRecipe) {
    //         const updateResult = await dbService.executeSql(
    //             `UPDATE ${RecipeSchema.tableName} SET ${RecipeSchema.thumbnailUrlColumn} = ?, ${RecipeSchema.cookTimeColumn} = ? WHERE ${RecipeSchema.nameColumn} = ? `,
    //             [recipe.thumbnail_url, recipe.cook_time, recipe.name],

    //         );
    //         continue;
    //     }


    //     const resInsert = await dbService.executeSql(
    //         `INSERT INTO ${RecipeSchema.tableName} (${RecipeSchema.nameColumn}, ${RecipeSchema.cookTimeColumn}, ${RecipeSchema.thumbnailUrlColumn}) VALUES (?,?,?)`,
    //         [recipe.name, recipe.cook_time, recipe.thumbnail_url],
    //     );



    //     try {
    //         const resRecipes = await getRecipesDbService();
    //         if (resRecipes.length != 0) {
    //             for (const _recipe of resRecipes) {
    //                 const recipeId = _recipe.id;
    //                 if (!recipeId) return;
    //                 await Promise.all([
    //                     await insertOrUpdateIngredients(Number(recipeId), recipe.ingredients, dbService),
    //                     await insertOrUpdateSteps(Number(recipeId), recipe.steps, dbService),
    //                 ])
    //             }
    //         }
    //     } catch (error) {
    //         console.log("CELCKEKCEK RES RECIPES error", error);
    //     }

    //     const asdasd = await getRecipesDbService();
    //     console.log("🚀 ~ createTableAndInsertExampleData ~ asdasd:", asdasd)
    // }


}

const initDatabase = async () => {
    // await openDatabase();
    await createTableAndInsertExampleData();
    return;
};

export { dbService, initDatabase, openDatabase };

