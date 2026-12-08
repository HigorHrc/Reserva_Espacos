
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeScreen from '../screens/HomeScreen';
import SpacesScreen from '../screens/SpacesScreen';
import SpaceDetailsScreen from '../screens/SpaceDetailsScreen';
import ReservationFormScreen from '../screens/ReservationFormScreen';
import MyReservationsScreen from '../screens/MyReservationsScreen';
import AgendaScreen from '../screens/AgendaScreen';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../styles/theme';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();


function SpacesFlow() {
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.primaryDeep }}
      edges={['top']}
    >
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.primaryDeep },
          headerTintColor: '#fff'
        }}
      >
        <Stack.Screen
          name="SpacesList"
          component={SpacesScreen}
          options={{ title: 'Espaços disponíveis' }}
        />
        <Stack.Screen
          name="SpaceDetails"
          component={SpaceDetailsScreen}
          options={{ title: 'Detalhes do espaço' }}
        />
        <Stack.Screen
          name="ReservationForm"
          component={ReservationFormScreen}
          options={{ title: 'Nova reserva' }}
        />
      </Stack.Navigator>
    </SafeAreaView>
  );
}



function ReservationsFlow() {
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.primaryDeep }}
      edges={['top']}
    >
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.primaryDeep },
          headerTintColor: '#fff'
        }}
      >
        <Stack.Screen
          name="MyReservationsList"
          component={MyReservationsScreen}
          options={{ title: 'Minhas reservas' }}
        />
        <Stack.Screen
          name="ReservationEdit"
          component={ReservationFormScreen}
          options={{ title: 'Editar reserva' }}
        />
      </Stack.Navigator>
    </SafeAreaView>
  );
}


export default function MainTabs() {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          height: 66 + insets.bottom,
          paddingBottom: 9 + insets.bottom,
          paddingTop: 8,
          backgroundColor: '#FFFFFF',
          borderTopColor: colors.border,
          borderTopWidth: 1,
          elevation: 12
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600'
        },
        tabBarIcon: () => {
          const icons = {
            'Início': '⌂',
            'Espaços': '▦',
            'Agenda': '▤',
            'Reservas': '◷'
          };

          return (
            <Text style={{ fontSize: 18 }}>
              {icons[route.name]}
            </Text>
          );
        }
      })}
    >
      <Tab.Screen name="Início" component={HomeScreen} />
      <Tab.Screen name="Espaços" component={SpacesFlow} />
      <Tab.Screen name="Agenda" children={() => (
      <SafeAreaView
        style={{ flex: 1, backgroundColor: colors.background }}
        edges={['top']}
      >
      <AgendaScreen />
    </SafeAreaView>
  )}
/>
      <Tab.Screen name="Reservas" component={ReservationsFlow} />
    </Tab.Navigator>
  );
}
