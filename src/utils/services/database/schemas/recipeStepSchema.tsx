import { RecipeStep } from "../db";
import { RecipeSchema } from "./recipeSchema";

class RecipeStepSchema {
    static tableName = 'recipe_step';
    static idColumn = 'id';
    static recipeIdColumn = 'recipe_id';
    static stepColumn = 'step';
    static imageUrlColumn = 'image_url';

    static createTableSql = (): string => {
        return `
            CREATE TABLE IF NOT EXISTS ${this.tableName} (
                ${this.idColumn} INTEGER PRIMARY KEY AUTOINCREMENT,
                ${this.recipeIdColumn} INTEGER,
                ${this.stepColumn} TEXT NOT NULL,
                ${this.imageUrlColumn} TEXT,
                FOREIGN KEY (${this.recipeIdColumn}) REFERENCES ${RecipeSchema.tableName}(${RecipeSchema.idColumn}) ON DELETE CASCADE
            )
        `;
    };

    static recipeSteps: RecipeStep[] = [{ step: "masukkan ayam ke dalam panci", image_url: "https://dfstudio-d420.kxcdn.com/wordpress/wp-content/uploads/2019/06/digital_camera_photo-1080x675.jpg" }]

}

export { RecipeStepSchema };
