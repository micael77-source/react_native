import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';
import './src/config/firebaseConfig'; // Initialize Firebase
import { ThemeProvider, useThemeContext } from './src/context/ThemeContext';
import { AuthProvider } from './src/context/AuthContext';
import React from 'react';

function AppInner() {
  const { navTheme } = useThemeContext();
  return (
    <NavigationContainer theme={navTheme}>
      <RootNavigator />
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppInner />
      </AuthProvider>
    </ThemeProvider>
  );
}
