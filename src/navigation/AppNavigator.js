import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import AddServiceScreen from '../screens/AddServiceScreen';
import ServiceDetailScreen from '../screens/ServiceDetailScreen';
import EditServiceScreen from '../screens/EditServiceScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerStyle: { backgroundColor: '#f15e75' },
        headerTintColor: '#ffffff',                 
        headerTitleStyle: { fontWeight: 'bold' },    
        headerTitleAlign: 'left',
      }}
    >
      <Stack.Screen 
        name="Login" 
        component={LoginScreen} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="AddService" 
        component={AddServiceScreen} 
        options={{ title: 'Service' }} 
      />
      <Stack.Screen 
        name="ServiceDetail" 
        component={ServiceDetailScreen} 
        options={{ title: 'Service detail' }} 
      />
      <Stack.Screen 
        name="EditService" 
        component={EditServiceScreen} 
        options={{ title: 'Service' }} 
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;