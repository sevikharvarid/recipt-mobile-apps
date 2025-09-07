import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';

export const firebaseDb = () => database();
export const firebaseAuth = () => auth();