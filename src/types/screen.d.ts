import { StackNavigationProp } from '@react-navigation/stack';

interface HomeBottomTabNavigatorParams { }
interface LoginScreenParams { }
interface DetailRecipeScreenParams { id?: string, callback?: CallBackWithParams<void, boolean> }
interface HomeScreenParams { }
interface MapViewScreenParams { }

export type ScreenParamList = {
    ToastScreen: ToastScreenParams;
    LoginScreen: LoginScreenParams;
    HomeScreen: HomeScreenParams;
    DetailRecipeScreen: DetailRecipeScreenParams;
    RegisterScreen: RegisterScreenParams;
    MapViewScreen: MapViewScreenParams;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export type INavigation<RouteName extends keyof ScreenParamList = keyof ScreenParamList> =
    StackNavigationProp<ScreenParamList, T>;

export type IRoute<RouteName extends keyof ScreenParamList = keyof ScreenParamList> = RouteProp<
    ScreenParamList,
    RouteName
>;

export type IBaseScreenProps<RouteName extends keyof ScreenParamList = keyof ScreenParamList> = {
    navigation: INavigation<RouteName>;
    route: IRoute<RouteName>
}
