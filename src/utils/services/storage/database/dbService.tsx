import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';

import { Platform } from 'react-native';
import migrations from './migrations';
import { Recipe, User } from './models';
import schema from './schema';

const adapter = new SQLiteAdapter({
    dbName: 'recipe-db',
    schema,
    migrations,
    jsi: Platform.OS === 'ios',
    onSetUpError: error => {
        console.log(error);
    },
});

const dbService = new Database({
    adapter,
    modelClasses: [
        Recipe,
        User,
    ],
});

const userCollection = dbService.collections.get<User>(User.table);
const recipeCollection = dbService.collections.get<Recipe>(Recipe.table);

export { dbService, recipeCollection, userCollection };

