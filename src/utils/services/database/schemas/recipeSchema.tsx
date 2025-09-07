
class RecipeSchema {
    static tableName = 'recipe';
    static idColumn = 'id';
    static nameColumn = 'name';
    static thumbnailUrlColumn = 'thumbnail_url';
    static cookTimeColumn = 'cook_time';

    static createTableSql = (): string => {
        return `
            CREATE TABLE IF NOT EXISTS ${this.tableName} (
                ${this.idColumn} INTEGER PRIMARY KEY AUTOINCREMENT,
                ${this.nameColumn} TEXT NOT NULL,
                ${this.thumbnailUrlColumn} TEXT,
                ${this.cookTimeColumn} TEXT
            )
        `;
    };
    
    static findByIdSql = (id: string): string => {
        return `
            SELECT *
            FROM ${this.tableName} AS ${this.tableName}
            WHERE ${this.tableName}.${this.idColumn} = "${id}"
        `;
    };

}

export { RecipeSchema };
