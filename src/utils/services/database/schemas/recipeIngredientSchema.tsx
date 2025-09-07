import { RecipeSchema } from "./recipeSchema";

class RecipeIngredientSchema {
    static tableName = 'recipe_ingredient';
    static idColumn = 'id';
    static recipeIdColumn = 'recipe_id';
    static ingredientColumn = 'ingredient';
    static createdAtColumn = 'created_at';

    static createTableSql = (): string => {
        return `
            CREATE TABLE IF NOT EXISTS ${this.tableName} (
                ${this.idColumn} INTEGER PRIMARY KEY AUTOINCREMENT,
                ${this.recipeIdColumn} INTEGER,
                ${this.ingredientColumn} TEXT NOT NULL,
                FOREIGN KEY (${this.recipeIdColumn}) REFERENCES ${RecipeSchema.tableName}(${RecipeSchema.idColumn}) ON DELETE CASCADE
            )
        `;
    };

}

export { RecipeIngredientSchema };
