import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { StatusBar } from 'expo-status-bar'
import Dashboard from './src/screens/Dashboard'
import ScreenTime from './src/screens/ScreenTime'
import Reflections from './src/screens/Reflections'
import Challenges from './src/screens/Challenges'
import Settings from './src/screens/Settings'

const Stack = createStackNavigator()

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Dashboard">
          <Stack.Screen name="Dashboard" component={Dashboard} options={{ title: 'Rawda' }} />
          <Stack.Screen name="ScreenTime" component={ScreenTime} options={{ title: 'Screen Time' }} />
          <Stack.Screen name="Reflections" component={Reflections} options={{ title: 'Reflections' }} />
          <Stack.Screen name="Challenges" component={Challenges} options={{ title: 'Challenges' }} />
          <Stack.Screen name="Settings" component={Settings} options={{ title: 'Settings' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  )
}
