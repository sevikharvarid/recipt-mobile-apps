import { RecipeSchema } from "./recipeSchema";

class RecipeProgressSchema {
    static tableName = 'recipe_progress';
    static idColumn = 'id';
    static recipeId = 'recipe_id';
    static userId = 'user_id';
    static percentageColumn = 'percentage';
    static latestStepColumn = 'latest_step';
    static statusColumn = 'status';


    static createTableSql = (): string => {
        return `
            CREATE TABLE IF NOT EXISTS ${this.tableName} (
                ${this.idColumn} INTEGER PRIMARY KEY AUTOINCREMENT,
                ${this.userId} INTEGER NOT NULL,
                ${this.recipeId} INTEGER NOT NULL,
                ${this.percentageColumn} INTEGER DEFAULT 0,
                ${this.latestStepColumn} INTEGER DEFAULT 0,
                ${this.statusColumn} TEXT,
                FOREIGN KEY (${this.recipeId}) REFERENCES ${RecipeSchema.tableName}(${RecipeSchema.idColumn}) ON DELETE CASCADE
            )
        `;
    };

}

export { RecipeProgressSchema };
