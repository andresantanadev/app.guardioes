import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// O endereço a partir daqui é '../screens/...'
import SplashScreen from '../screens/SplashScreen';
import ProfileCreationScreen from '../screens/ProfileCreationScreen';
import MainMenuScreen from '../screens/MainMenuScreen';
import GameplayScreen from '../screens/GameplayScreen';
import ScoreScreen from '../screens/ScoreScreen';
import HowToPlayScreen from '../screens/HowToPlayScreen';
import StoryScreen from '../screens/StoryScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="ProfileCreation" component={ProfileCreationScreen} />
        <Stack.Screen name="MainMenu" component={MainMenuScreen} />
        <Stack.Screen name="Gameplay" component={GameplayScreen} />
        <Stack.Screen name="Score" component={ScoreScreen} />
        <Stack.Screen name="HowToPlay" component={HowToPlayScreen} />
        <Stack.Screen name="Story" component={StoryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;