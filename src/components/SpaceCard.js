import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { colors } from '../styles/theme';

export default function SpaceCard({ space, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{space.nome}</Text>
        <Text style={styles.meta}>{space.tipo || 'Espaço escolar'} · {space.localizacao || 'Campus'}</Text>
        <Text style={styles.capacity}>Capacidade: {space.capacidade || 'Não informada'} pessoas</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 15, padding: 15, marginBottom: 12, borderWidth: 1, borderColor: colors.border },
  name: { color: colors.text, fontSize: 16, fontWeight: '700' },
  meta: { color: colors.muted, marginTop: 4, fontSize: 12 },
  capacity: { color: colors.primary, marginTop: 6, fontSize: 12, fontWeight: '600' },
  arrow: { color: colors.primary, fontSize: 28, paddingLeft: 8 }
});
