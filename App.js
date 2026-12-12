import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './src/navigation/StackNavigator';
import { ExpensesProvider, useExpenses } from './src/context/ExpensesContext';
import OfflineBanner from './src/components/OfflineBanner';

function AppContent() {
  const { isLoaded, syncError } = useExpenses();

  if (!isLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <OfflineBanner />
      {syncError ? (
        <View style={{ padding: 12, backgroundColor: '#fef2f2' }}>
          <Text style={{ color: '#b91c1c', textAlign: 'center' }}>
            {syncError}
          </Text>
        </View>
      ) : null}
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
    </View>
  );
}

export default function App() {
  return (
    <ExpensesProvider>
      <AppContent />
    </ExpensesProvider>
  );
}