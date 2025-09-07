import { User } from '../db';
import { openDatabase } from '../dbService';
import { UserSchema } from '../schemas';


const getUsersDbService = async () => {
  const db = await openDatabase();
  const results = await db?.executeSql(`SELECT * FROM ${UserSchema.tableName}`);

  // Parsing SQLite rows into an array of User objects
  const users: User[] = [];
  results?.forEach(result => {
    for (let i = 0; i < result.rows.length; i++) {
      users.push(result.rows.item(i));
    }
  });

  return users;
};

const createUsersDbService = async (user: User) => {
  const db = await openDatabase();
  const createdAt = new Date().toISOString();

  const existingUser = await db?.executeSql(UserSchema.findByEmailSql(user.email));
  if (existingUser?.[0].rows.length !== 0) {
    throw 'Email  already exists';
  }

  await db?.executeSql(
    `INSERT INTO 
      ${UserSchema.tableName} 
    (${UserSchema.nameColumn},${UserSchema.emailColumn},${UserSchema.passwordColumn},${UserSchema.createdAtColumn}) 
    VALUES
    ('${user.name}','${user.email}','${user.password}','${createdAt}') 
    `,
  );

};

const findUserByEmailDbService = async (user: Pick<User, 'email'>): Promise<User> => {
  const db = await openDatabase();
  const resExistingUser = await db?.executeSql(UserSchema.findByEmailSql(user.email));
  if (!resExistingUser || resExistingUser?.[0].rows.length === 0) {
    throw 'User not found';
  }

  return resExistingUser?.[0].rows.item(0);
};

const findUserByIdDbService = async (userId: number) => {
  const db = await openDatabase();
  const existingUser = await db?.executeSql(UserSchema.findByIdSql(userId));
  if (!existingUser || existingUser?.[0].rows.length === 0) {
    throw 'User not found';
  }

  return existingUser?.[0].rows.item(0);
};

const updateUserProfileDbService = async (userId: number, updateData: Partial<User>) => {
  // Open database connection
  const db = await openDatabase();
  // Build update query
  let updateSql = `
    UPDATE ${UserSchema.tableName}
    SET `;

  // Dynamically build SET clause based on updateData keys
  const updateParts = [];
  for (const key in updateData) {
    if (key !== 'id') { // Avoid updating ID
      updateParts.push(`${key} = '${updateData[key as keyof User]}'`);
    }
  }
  updateSql += updateParts.join(', ');

  // Add WHERE clause for user identification
  updateSql += ` WHERE id = ${userId}`;

  // Execute the update query
  await db?.executeSql(updateSql);

  console.log('User profile updated');
};

export { createUsersDbService, findUserByEmailDbService, findUserByIdDbService, getUsersDbService, updateUserProfileDbService };

