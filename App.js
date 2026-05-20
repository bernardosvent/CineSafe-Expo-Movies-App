import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme as NavigationDarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider, MD3DarkTheme, adaptNavigationTheme } from 'react-native-paper';

import HomeScreen from './src/screens/HomeScreen';
import DetailsScreen from './src/screens/DetailsScreen';
import MoviesScreen from './src/screens/MoviesScreen';

// Adapt React Navigation themes to merge perfectly with React Native Paper MD3
const { DarkTheme } = adaptNavigationTheme({
  reactNavigationDark: NavigationDarkTheme,
});

// Pure React Native Paper Dark Theme (MD3)
const premiumPaperTheme = {
  ...MD3DarkTheme,
  version: 3, // Force Material Design 3
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#bb86fc',
    secondary: '#03dac6',
    background: '#121212',
    surface: '#1e1e1e',
  },
};

// Pure React Navigation Dark Theme
const premiumNavTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#bb86fc',
    background: '#121212',
    card: '#1e1e1e',
    text: '#ffffff',
    border: '#2c2c2c',
  },
};

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider theme={premiumPaperTheme}>
      <NavigationContainer theme={premiumNavTheme}>
        <StatusBar style="light" backgroundColor="#121212" />
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#1e1e1e',
            },
            headerTintColor: '#ffffff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            headerShadowVisible: false,
            contentStyle: {
              backgroundColor: '#121212',
            },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ headerShown: false }} // Beautiful custom image hero header
          />
          <Stack.Screen
            name="Details"
            component={DetailsScreen}
            options={{ title: 'Sobre o CineSafe' }}
          />
          <Stack.Screen
            name="Movies"
            component={MoviesScreen}
            options={{ headerShown: false }} // Custom header using Appbar for rich features
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
