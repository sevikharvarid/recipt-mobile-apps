import { User } from "../db";
import { firebaseAuth, firebaseDb } from "./firebaseService";

const updateUserService = async (user: AtLeast<User, 'id'>) => {
    try {
        await Promise.all([
            firebaseAuth().currentUser?.updateProfile({ displayName: user.name }),
            firebaseDb().ref(`/users/${user.id}`).set(user),
        ]);
    } catch (error) {
        console.log("🚀 ~ updateUserService ~ error:", error)
    }
}

const getUserByIdService = async (userId?: string): Promise<User | undefined> => {
    try {
        const user = (await firebaseDb().ref(`/users/${userId}`).once('value')).toJSON() as User;
        return user;
    } catch (error) {
        console.log("🚀 ~ getUserByIdService ~ error:", error)
    }
}

export { getUserByIdService, updateUserService };

