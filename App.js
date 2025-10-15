import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import CalculatorScreen from './src/screens/CalculatorScreen';
import TodoListScreen from './src/screens/TodoListScreen';
import WeatherScreen from './src/screens/WeatherScreen';
import TicTacToeScreen from './src/screens/TicTacToeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }} // 👈 hides default header
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Calculator" component={CalculatorScreen} />
        <Stack.Screen name="To-Do List" component={TodoListScreen} />
        <Stack.Screen name="Weather Info" component={WeatherScreen} />
        <Stack.Screen name="Tic-Tac-Toe" component={TicTacToeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
