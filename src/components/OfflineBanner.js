import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { useNetworkStatus } from '../hooks/useNetworkStatus';

export default function OfflineBanner() {
  const { isOnline } = useNetworkStatus();

  if (isOnline) return null;

  return (
    <View style={styles.banner}>
      <Text style={styles.text}>
        Sin conexión. Podés seguir usando la app y los cambios se sincronizan al volver.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { padding: 12, backgroundColor: '#fef3c7' },
  text: { color: '#92400e', textAlign: 'center' },
});