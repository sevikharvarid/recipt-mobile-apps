import { appSchema, tableSchema } from '@nozbe/watermelondb'
import { Recipe, User } from './models'

export default appSchema({
    version: 3,
    tables: [
        tableSchema({
            name: User.table,
            columns: [
                { name: 'name', type: 'string', isOptional: true },
                { name: 'email', type: 'string', isOptional: true },
                { name: 'password', type: 'string', isOptional: true },
                { name: 'photo', type: 'string', isOptional: true },
            ],
        }),
        tableSchema({
            name: Recipe.table,
            columns: [
                { name: 'name', type: 'string', isOptional: true },
                { name: 'description', type: 'string', isOptional: true },
                { name: 'photo', type: 'string', isOptional: true },
            ],
        }),
        // and so on
    ]
})