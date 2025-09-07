import { Model } from "@nozbe/watermelondb";
import { field } from "@nozbe/watermelondb/decorators";

class User extends Model {
    static table = "user";
    // static associations = {
    //     categories: { type: "belongs_to", key: "category_id" },
    // };

    @field("name") name?: string;
    @field("email") email?: string;
    @field("password") password?: string;
    @field("photo") photo?: string;
}
export { User };

