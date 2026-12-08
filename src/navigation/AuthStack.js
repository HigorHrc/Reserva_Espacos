import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import { colors } from '../styles/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const Stack = createNativeStackNavigator();


export default function AuthStack() {
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.primaryDeep }}
      edges={['top']}
    >
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.primaryDeep },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: colors.background }
        }}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            title: 'Reserva Escolar',
            headerShown: false
          }}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ title: 'Criar conta' }}
        />
      </Stack.Navigator>
    </SafeAreaView>
  );
}

