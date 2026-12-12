import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {addDoc,collection,deleteDoc,doc,getDocs,onSnapshot,serverTimestamp} from 'firebase/firestore';
import { EXPENSES_KEY } from '../constants/storageKeys';
import { db } from '../services/firebase';

const ExpensesContext = createContext(null);

export function ExpensesProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [syncError, setSyncError] = useState('');

  useEffect(() => {
    let active = true;
    let unsubscribe;

    const connectToExpenses = async () => {
      try {
        const expensesCollection = collection(db, 'expenses');
        const existingExpenses = await getDocs(expensesCollection);

        if (existingExpenses.empty) {
          const stored = await AsyncStorage.getItem(EXPENSES_KEY);
          if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) {
              await Promise.all(
                parsed.map(({ id, ...expense }) =>
                  addDoc(expensesCollection, {
                    ...expense,
                    createdAt: serverTimestamp(),
                  }),
                ),
              );
            }
          }
        }

        if (!active) return;

        unsubscribe = onSnapshot(
          expensesCollection,
          (snapshot) => {
            setExpenses(
              snapshot.docs.map((expenseDocument) => {
                const data = expenseDocument.data(); 
                return{ 
                  id: expenseDocument.id,
                  ...data,
                  titulo: data.titulo ?? data.description ?? '',
                  monto: data.monto ?? data.amount ?? 0,
                  categoria: data.categoria ?? data.category ?? '',
                  receiptUrl: data.receiptUrl ?? null,
                };
              }),
            ); 
            setSyncError('');
            setIsLoaded(true);
          },
          (error) => {
            console.error('Error al sincronizar los gastos:', error);
            setSyncError('No se pudieron sincronizar los gastos con Firestore.');
            setIsLoaded(true);
          },
        );
      } catch (error) {
        console.error('Error al conectar con Firestore:', error);
        if (active) {
          setSyncError('No se pudieron cargar los gastos desde Firestore.');
          setIsLoaded(true);
        }
      }
    };

    connectToExpenses();

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const addExpense = async (expense) => {
    try {
      await addDoc(collection(db, 'expenses'), {
        ...expense,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      console.error('Error al guardar el gasto en Firestore:', error);
      throw error;
    }
  };

  const removeExpense = async (id) => {
    try {
      await deleteDoc(doc(db, 'expenses', id));
    } catch (error) {
      console.error('Error al eliminar el gasto de Firestore:', error);
      throw error;
    }
  };

  const getExpenseById = (id) => expenses.find((expense) => expense.id === id);

  return (
    <ExpensesContext.Provider
      value={{
        expenses,
        isLoaded,
        syncError,
        addExpense,
        removeExpense,
        getExpenseById,
      }}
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