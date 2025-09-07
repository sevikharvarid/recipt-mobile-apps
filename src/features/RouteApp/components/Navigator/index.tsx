import { HomeScreen } from '@features/HomeScreen';
import { DetailRecipeScreen, MapViewScreen } from '@features/index';
import { LoginScreen } from '@features/LoginScreen';
import { RegisterScreen } from '@features/RegisterScreen';
import { createStackNavigator } from '@react-navigation/stack';
import { ScreenParamList } from '@type/screen';
import React, { FC } from 'react';
import { useNavigator } from './useNavigator';

const Stack = createStackNavigator<ScreenParamList>();

type Props = {};

const Navigator: FC<Props> = ({}) => {
  const {screenListeners} = useNavigator();

  return (
    <Stack.Navigator
      initialRouteName="LoginScreen"
      screenListeners={screenListeners}
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name={'LoginScreen'} component={LoginScreen} />
      <Stack.Screen name={'RegisterScreen'} component={RegisterScreen} />
      <Stack.Screen name={'HomeScreen'} component={HomeScreen} />
      <Stack.Screen name={'DetailRecipeScreen'} component={DetailRecipeScreen} />
      <Stack.Screen name={'MapViewScreen'} component={MapViewScreen} />
    </Stack.Navigator>
  );
};

export default Navigator;
