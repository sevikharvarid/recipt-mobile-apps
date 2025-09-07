import { ToastInstance } from '@components/ToastWrapper';
import { NavigationContainer } from '@react-navigation/native';
import { ThemeProvider } from '@states/context/ThemeContext';
import { rootStore } from '@states/redux';
import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider } from 'react-redux';
import Navigator from './components/Navigator';
import styles from './styles';

function RouteApp(): React.JSX.Element {
  return (
    <ThemeProvider>
      <Provider store={rootStore}>
        <SafeAreaView style={styles.safeAreaView}>
          <StatusBar translucent animated networkActivityIndicatorVisible />
          <GestureHandlerRootView style={styles.gestureHandlerStyle}>
            <NavigationContainer>
              {/* List Screen */}
              <Navigator />
            </NavigationContainer>
          </GestureHandlerRootView>
          <ToastInstance />
        </SafeAreaView>
      </Provider>
    </ThemeProvider>
  );
}

export default RouteApp;
