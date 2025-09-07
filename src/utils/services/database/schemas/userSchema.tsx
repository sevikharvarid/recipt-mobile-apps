class UserSchema {
    static tableName = 'user';
    static idColumn = 'id';
    static nameColumn = 'name';
    static emailColumn = 'email';
    static createdAtColumn = 'created_at';
    static passwordColumn = 'password';

    static createTableSql = (): string => {
        return `
            CREATE TABLE IF NOT EXISTS ${this.tableName} (
                ${this.idColumn} INTEGER PRIMARY KEY AUTOINCREMENT,
                ${this.nameColumn} TEXT NOT NULL,
                ${this.emailColumn} TEXT NOT NULL UNIQUE,
                ${this.passwordColumn} TEXT NOT NULL,
                ${this.createdAtColumn} TEXT NOT NULL
            )
        `;
    };

    static findByEmailSql = (email: string): string => {
        return `SELECT * FROM ${this.tableName} WHERE ${this.emailColumn} = "${email}"`;
    };

    static findByIdSql = (id: number): string => {
        return `SELECT * FROM ${this.tableName} WHERE ${this.idColumn} = "${id}"`;
    };
}

export { UserSchema };
