//parte de pupin

import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useExpenses } from '../context/ExpensesContext';
import { CATEGORIES } from '../data/categories';

export default function CamposFormulario({ navigation }) {
  const { addExpense } = useExpenses();

  const [nombreGasto, setNombreGasto] = useState('');
  const [monto, setMonto] = useState('');
  const [categoria, setCategoria] = useState('');
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');

  const handleGuardar = async () => {
    setError('');
    setExito('');

    const trimmedTitulo = nombreGasto.trim();
    if (!trimmedTitulo) {
      setError('El nombre del gasto no puede estar vacío.');
      return;
    }

    const parsedMonto = Number(monto.replace(',', '.'));
    if (!Number.isFinite(parsedMonto) || parsedMonto <= 0) {
      setError('El monto debe ser un número mayor a cero.');
      return;
    }

    if (!categoria) {
      setError('Seleccioná una categoría.');
      return;
    }

    try {
      await addExpense({
        titulo: trimmedTitulo,
        monto: parsedMonto,
        categoria,
      });
    } catch {
      setError('No se pudo guardar el gasto. Revisá la conexión con Firestore.');
      return;
    }

    setNombreGasto('');
    setMonto('');
    setCategoria('');
    setExito('Gasto guardado correctamente.');

    if (navigation?.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.form}>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      {exito ? <Text style={styles.successText}>{exito}</Text> : null}

      <TextInput
        style={styles.input}
        placeholder="Nombre del gasto"
        keyboardType="default"
        value={nombreGasto}
        onChangeText={setNombreGasto}
      />

      <TextInput
        style={styles.input}
        placeholder="Monto ($)"
        keyboardType="decimal-pad"
        value={monto}
        onChangeText={setMonto}
      />

      <Text style={styles.label}>Categoría</Text>
      <View style={styles.categoriesContainer}>
        {CATEGORIES.map((cat) => {
          const isSelected = categoria === cat.name;
          return (
            <Pressable
              key={cat.name}
              style={[
                styles.categoryChip,
                isSelected && styles.categoryChipSelected,
              ]}
              onPress={() => setCategoria(cat.name)}
            >
              <Text
                style={[
                  styles.categoryText,
                  isSelected && styles.categoryTextSelected,
                ]}
              >
                {cat.icon} {cat.name}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable style={styles.saveButton} onPress={handleGuardar}>
        <Text style={styles.saveButtonText}>Guardar Gasto</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    width: '100%',
  },
  errorText: {
    color: '#b91c1c',
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
    fontSize: 14,
  },
  successText: {
    color: '#166534',
    backgroundColor: '#f0fdf4',
    borderColor: '#bbf7d0',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
    fontSize: 14,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
    padding: 12,
    borderRadius: 6,
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495E',
    marginBottom: 8,
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  categoryChip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cccccc',
  },
  categoryChipSelected: {
    backgroundColor: '#2a514b',
    borderColor: '#2a514b',
  },
  categoryText: {
    fontSize: 14,
    color: '#34495E',
  },
  categoryTextSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#2a514b',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});