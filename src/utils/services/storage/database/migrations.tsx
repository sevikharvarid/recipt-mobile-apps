import { createTable, schemaMigrations } from '@nozbe/watermelondb/Schema/migrations'
import { Recipe, User } from './models'

export default schemaMigrations({
    migrations: [
        // used for table versioning
        {
            toVersion: 3, // ⚠️ Set this to a number one larger than the current schema version
            steps: [
                createTable({
                    name: User.table,
                    columns: [
                        { name: 'name', type: 'string', isOptional: true },
                        { name: 'email', type: 'string', isOptional: true },
                        { name: 'password', type: 'string', isOptional: true },
                        { name: 'photo', type: 'string', isOptional: true },
                    ],
                }),
                createTable({
                    name: Recipe.table,
                    columns: [
                        { name: 'name', type: 'string', isOptional: true },
                        { name: 'description', type: 'string', isOptional: true },
                        { name: 'photo', type: 'string', isOptional: true },
                    ],
                }),
            ],
        },
    ],
})