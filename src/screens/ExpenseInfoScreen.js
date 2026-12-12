import React from 'react';
import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useExpenses } from '../context/ExpensesContext';
import { getReceiptThumbnail } from '../utils/receipts';

export default function ExpenseInfoScreen({ route }) {
  const { getExpenseById } = useExpenses();
  const expense = getExpenseById(route.params?.id);

  if (!expense) {
    return (
      <View style={styles.container}>
        <Text style={styles.notFound}>No se encontró el gasto solicitado :c</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>{expense.titulo}</Text>
      <Text style={styles.monto}>${Number(expense.monto).toLocaleString()}</Text>
      <Text style={styles.categoria}>Categoría: {expense.categoria}</Text>

      <Text style={styles.seccion}>Comprobante</Text>
      {expense.receiptUrl ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ver el comprobante completo"
          onPress={() => Linking.openURL(expense.receiptUrl)}
        >
          <Image
            source={{ uri: getReceiptThumbnail(expense.receiptUrl, 800) }}
            style={styles.comprobante}
            resizeMode="contain"
          />
          <Text style={styles.ayuda}>Tocá la imagen para verla completa</Text>
        </Pressable>
      ) : (
        <Text style={styles.sinComprobante}>Sin comprobante adjunto</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    padding: 24,
  },
  titulo: {
    color: '#2C3E50',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  monto: {
    color: '#2a514b',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  categoria: {
    color: '#34495E',
    fontSize: 16,
  },
  seccion: {
    color: '#2C3E50',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 24,
    marginBottom: 8,
  },
  comprobante: {
    width: '100%',
    height: 320,
    borderRadius: 8,
    backgroundColor: '#e4e4e4',
  },
  ayuda: {
    color: '#34495E',
    fontSize: 13,
    marginTop: 6,
    textAlign: 'center',
  },
  sinComprobante: {
    color: '#34495E',
    fontSize: 15,
  },
  notFound: {
    color: '#34495E',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 32,
  },
});