import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AboutScreen from '@/Screens/AboutScreen';
import HomeScreen from '@/Screens/HomeScreen';
import RecipeDetailScreen from '@/Screens/RecipeDetailScreen';
import RecipeListScreen from '@/Screens/RecipeListScreen';
import { colors } from '@/styles/styles';

// Stack navigator: opening a screen pushes it on top, Back pops it off.
// Flow: Home -> RecipeList -> RecipeDetail, and Home -> About.
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    // SafeAreaProvider lets screens avoid the phone's notch and status bar
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {/* NavigationContainer manages the navigation system */}
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerShown: false, // each screen draws our own Header with a Back button
            contentStyle: { backgroundColor: colors.background },
          }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="RecipeList" component={RecipeListScreen} />
          {/* RecipeDetail receives the recipe id as a route parameter */}
          <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} />
          <Stack.Screen name="About" component={AboutScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
