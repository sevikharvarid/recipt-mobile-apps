import IcLogo from '@assets/svg/ic_logo.svg';
import { Button } from '@components/Button';
import { InputText } from '@components/InputText';
import { MainText } from '@components/MainText';
import { MainView } from '@components/MainView';
import { Colors } from '@utils/constants';
import React from 'react';
import { Controller } from 'react-hook-form';
import { ScrollView, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import styles from './styles';
import useRegister from './useRegister';



const RegisterScreen = () => {
  const { control, handleSubmit, onButtonRegisterPressed, errors, getValues, isLoading } = useRegister();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollView}>

        <IcLogo style={styles.image} width={140} height={140} />


        <View style={styles.card}>
          <MainText style={styles.title} >Register</MainText>

          <Controller
            control={control}
            name="name"
            rules={{ required: 'Nama is required.' }}
            render={({ field: { onChange, value } }) => {
              return <InputText
                label="Nama"
                errorMessage={errors.name?.message}
                borderWidth={1}
                height={40}
                borderRadius={10}
                defaultValue={value}
                onChangeText={onChange}
              />;
            }}
          />

          <MainView marginVertical={10} />

          <Controller
            control={control}
            name="email"
            rules={{ required: 'Email is required.' }}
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

          <MainView marginVertical={10} />

          <Controller
            control={control}
            name="password"
            rules={{ required: 'Password is required.' }}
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

          <MainView marginVertical={10} />

          <Controller
            control={control}
            name="confirm_password"
            rules={{
              required: 'Confirm password is required.',
              validate: (text) => {
                const { password } = getValues();
                return password === text || 'Passwords should match!';
              },
            }}
            render={({ field: { onChange, value } }) => {
              return <InputText
                errorMessage={errors.confirm_password?.message}
                label="Confirm Password"
                borderWidth={1}
                secure
                maskEntry={true}
                height={40}
                borderRadius={10}
                defaultValue={value}
                onChangeText={onChange}
              />;
            }}
          />

          <MainView marginVertical={10} />
          {
            isLoading ? <ActivityIndicator color={Colors.primary.base} /> :
              < Button label="Register" action={handleSubmit(onButtonRegisterPressed)} />
          }

        </View>
      </ScrollView>
    </View>
  );
};

export { RegisterScreen };

