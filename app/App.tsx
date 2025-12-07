import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { Provider } from 'react-redux';
import AddExerciseScreen from './AddExerciseScreen';
import ExerciseDetailScreen from './ExerciseDetailsScreen';
import HomeScreen from './HomeScreen';
import { store } from './src/store';

export type RootStackParamList = {
  Home: undefined;
  Detail: { exerciseId: string };
  Add: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Fitness Tracker' }} />
          <Stack.Screen name="Detail" component={ExerciseDetailScreen} options={{ title: 'Exercise' }} />
          <Stack.Screen name="Add" component={AddExerciseScreen} options={{ title: 'Add Exercise' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}