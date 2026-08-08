import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import AddServiceScreen from '../screens/AddServiceScreen';
import ServiceDetailScreen from '../screens/ServiceDetailScreen';
import EditServiceScreen from '../screens/EditServiceScreen';

// Import thêm 2 màn hình phụ không nằm trong Bottom Tab
import AddCustomerScreen from '../screens/AddCustomerScreen';
import TransactionDetailScreen from '../screens/TransactionDetailScreen';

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

      <Stack.Screen 
        name="AddCustomer" 
        component={AddCustomerScreen} 
        options={{ title: 'Add customer' }} 
      />
      <Stack.Screen 
        name="TransactionDetail" 
        component={TransactionDetailScreen} 
        options={{ title: 'Transaction detail' }} 
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;