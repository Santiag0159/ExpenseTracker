import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { EXPENSES_KEY } from '../constants/storageKeys';

const ExpensesContext = createContext(null);

export function ExpensesProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

   useEffect(() => {
    const loadExpenses = async () => {
      try {
        const stored = await AsyncStorage.getItem(EXPENSES_KEY);
        if (stored !== null) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setExpenses(parsed);
          }
        }
      } catch (error) {
        console.error('Error al cargar los gastos:', error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadExpenses();
  }, []);

    useEffect(() => {
    if (!isLoaded) return;

    const saveExpenses = async () => {
      try {
        await AsyncStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
      } catch (error) {
        console.error('Error al guardar los gastos:', error);
      }
    };

    saveExpenses();
  }, [expenses, isLoaded]);

  const addExpense = (expense) => {
    const newExpense = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      ...expense,
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const removeExpense = (id) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  const getExpenseById = (id) => expenses.find((expense) => expense.id === id);

  return (
    <ExpensesContext.Provider
      value={{ expenses, isLoaded, addExpense, removeExpense, getExpenseById }}
    >
      {children}
    </ExpensesContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpensesContext);
  if (!context) {
    throw new Error('useExpenses debe usarse dentro de un ExpensesProvider');
  }
  return context;
}