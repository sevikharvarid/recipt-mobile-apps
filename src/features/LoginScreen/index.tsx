import IcLogo from '@assets/svg/ic_logo.svg';
import { Button } from '@components/Button';
import { InputText } from '@components/InputText';
import { MainText } from '@components/MainText';
import { MainView } from '@components/MainView';
import React from 'react';
import { Controller } from 'react-hook-form';
import { View } from 'react-native';
import { Pressable, ScrollView } from 'react-native-gesture-handler';
import styles from './styles';
import useLogin from './useLogin';






const LoginScreen = () => {
  const { isLoading, control, handleSubmit, onButtonLoginPressed, errors, onButtonRegisterPressed } = useLogin();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollView}>

        <IcLogo style={styles.image} width={140} height={140} />

        <View style={styles.card}>
          <MainText style={styles.title} >Log In</MainText>

          <Controller
            control={control}
            name="email"
            // rules={{ required: 'Email is required.' }}
            render={({ field: { onChange, value } }) => {
              return <InputText
                label="Email"
                errorMessage={errors.email?.message}
                borderWidth={1}
                height={40}
                borderRadius={10}
                defaultValue={value}
                onChangeText={onChange}
              />;
            }}
          />

          <MainView marginVertical={12} />

          <Controller
            control={control}
            name="password"
            // rules={{ required: 'Password is required.' }}
            render={({ field: { onChange, value } }) => {
              return <InputText
                errorMessage={errors.password?.message}
                label="Password"
                borderWidth={1}
                height={40}
                secure
                maskEntry={true}
                borderRadius={10}
                defaultValue={value}
                onChangeText={onChange}
              />;
            }}
          />

          <MainView marginVertical={4} />

          <MainText textAlign="right">Forgot Password?</MainText>

          <MainView marginVertical={10} />

          <Button label="Sign in" isLoading={isLoading} action={handleSubmit(onButtonLoginPressed)} />

          <MainView flexDirection="row" justifyContent='center'>
            <MainText style={styles.link}>Don't Have an Account? </MainText>
            <Pressable onPress={onButtonRegisterPressed} >
              <MainText style={styles.link} fontWeight={'bold'}>Create Now!</MainText>
            </Pressable>
          </MainView>

        </View>

      </ScrollView>
    </View>
  );
};

export { LoginScreen };

