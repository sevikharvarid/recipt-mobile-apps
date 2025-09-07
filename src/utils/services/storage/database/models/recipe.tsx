import { Model } from "@nozbe/watermelondb";
import { field } from "@nozbe/watermelondb/decorators";

class Recipe extends Model {
    static table = "recipe";
    // static associations = {
    //     categories: { type: "belongs_to", key: "category_id" },
    // };

    @field("name") name?: string;
    @field("description") description?: string;
    @field("photo") photo?: string;
}
export { Recipe };
