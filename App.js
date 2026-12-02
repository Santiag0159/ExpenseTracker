import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './src/navigation/StackNavigator';
import { ExpensesProvider, useExpenses } from './src/context/ExpensesContext';

function AppContent() {
  const { isLoaded } = useExpenses();

  if (!isLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer
      linking={{
        config: {
          screens: {
            MainTabs: {
              screens: {
                Inicio: '',
                MisGastos: 'expenses',
              },
            },
            ExpenseDetail: 'expenses/:id',
          },
        },
      }}
    >
      <StackNavigator />
    </NavigationContainer>
  );
}

export default function App() {
    return (
    <ExpensesProvider>
      <AppContent />
    </ExpensesProvider>
  );
}