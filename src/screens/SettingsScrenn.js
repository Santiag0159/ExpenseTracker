import React, { useEffect, useState } from 'react';
import { View, Text, Switch, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SETTINGS_KEY } from '../constants/storageKeys';

const DEFAULT_SETTINGS = { notifications: true, darkMode: false };

export default function SettingsScreen() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [settingsLoaded, setSettingsLoaded] = useState(false);

   useEffect(() => {
    const loadSettings = async () => {
      try {
        const stored = await AsyncStorage.getItem(SETTINGS_KEY);
        if (stored !== null) {
          const parsed = JSON.parse(stored);
          if (parsed && typeof parsed === 'object') {
            setSettings({ ...DEFAULT_SETTINGS, ...parsed });
          }
        }
      } catch (error) {
        console.error('Error al cargar los ajustes:', error);
      } finally {
        setSettingsLoaded(true);
      }
    };
    loadSettings();
  }, []);


  useEffect(() => {
    if (!settingsLoaded) return;
    const saveSettings = async () => {
      try {
        await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      } catch (error) {
        console.error('Error al guardar los ajustes:', error);
      }
    };
    saveSettings();
  }, [settings, settingsLoaded]);

  if (!settingsLoaded) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Notificaciones</Text>
        <Switch
          value={settings.notifications}
          onValueChange={(value) =>
            setSettings((prev) => ({ ...prev, notifications: value }))
          }
        />
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Modo oscuro</Text>
        <Switch
          value={settings.darkMode}
          onValueChange={(value) =>
            setSettings((prev) => ({ ...prev, darkMode: value }))
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  label: { fontSize: 16 },
});