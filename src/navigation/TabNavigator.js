import React from 'react';
import { Button, Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import SettingsScreen from '../screens/SettingsScrenn';

import HomeScreen from '../screens/HomeScreen';
import ExpensesScreen from '../screens/ExpensesScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator({ navigation }) {
    return (
    <Tab.Navigator
        screenOptions={({ route}) => ({
            tabBarIcon: ({ focused, color, size }) => {
               if (route.name === 'Inicio') {
                 return <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />;
                }
               if (route.name === 'Ajustes') {
                 return <Ionicons name={focused ? 'settings' : 'settings-outline'} size={size} color={color} />;
       }
              return (
            <Image
              source={require('../assets/billetera.png')}
              style={{ width: size, height: size, tintColor: color }}
           />
         );
  },
            tabBarActiveTintColor: 'tomato',
            tabBarInactiveTintColor: 'gray',
        })}>
        <Tab.Screen 
        name="Inicio" 
        component={HomeScreen} 
        />
        <Tab.Screen 
        name="MisGastos" 
        component={ExpensesScreen} 
        options={{
            title: 'Mis Gastos',
            headerRight: () => (
            <Button 
                title="+ Nuevo" 
                onPress={() => navigation.navigate('PantallaFormulario')} 
            />
            ),
        }}
        />
        <Tab.Screen 
        name="Ajustes" 
        component={SettingsScreen} />
    </Tab.Navigator>
    );
}