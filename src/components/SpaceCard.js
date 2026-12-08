import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { colors } from '../styles/theme';

export default function SpaceCard({ space, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.content}>
        <Text style={styles.name}>{space.nome}</Text>
        <Text style={styles.meta}>{space.tipo || 'Espaço escolar'} · {space.localizacao || 'Campus'}</Text>
        <Text style={styles.capacity}>Capacidade: {space.capacidade || 'Não informada'} pessoas</Text>
      </View>
      <View style={styles.arrowWrap}><Text style={styles.arrow}>›</Text></View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 18, padding: 15, marginBottom: 12, borderWidth: 1, borderColor: colors.border, shadowColor: colors.shadow, shadowOpacity: 0.04, shadowRadius: 9, shadowOffset: { width: 0, height: 4 }, elevation: 1 },
  symbol: { width: 48, height: 48, borderRadius: 15, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center', marginRight: 13 },
  symbolText: { color: colors.primary, fontSize: 24, fontWeight: '800' },
  content: { flex: 1 },
  name: { color: colors.text, fontSize: 15, fontWeight: '800' },
  meta: { color: colors.muted, marginTop: 4, fontSize: 11 },
  capacity: { color: colors.primary, marginTop: 7, fontSize: 11, fontWeight: '800' },
  arrowWrap: { width: 28, height: 28, borderRadius: 10, backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  arrow: { color: colors.primary, fontSize: 23, lineHeight: 25 },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] }
});
