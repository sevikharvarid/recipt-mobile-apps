import { IUser } from "@type/global";
import { dbService, userCollection } from "../dbService";

const getUsersService = async () => await userCollection.query().fetch();
const findUserService = async (id: number) => await userCollection.find(id.toString());
const addUserService = async (user: IUser) => {
    return await dbService.write(async _ => {
        await userCollection.create((entity) => {
            entity.name = user.name;
            entity.email = user.email;
            entity.password = user.password;
            entity.photo = user.photo;
        });
    });
};

const deleteUserService = async (id: number) => {
    await dbService.write(async () => {
        const user = await userCollection.find(id.toString());
        await user?.destroyPermanently();
    });
}

// This is how you make your app reactive! ✨
// const enhance = withObservables(['comment'], ({ comment }) => ({
//     comment,
//   }))
//   const EnhancedComment = enhance(Comment)

export { addUserService, deleteUserService, findUserService, getUsersService };

