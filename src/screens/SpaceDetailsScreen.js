import React from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import AppButton from '../components/AppButton';
import { colors } from '../styles/theme';

export default function SpaceDetailsScreen({ route, navigation }) {
  const { space } = route.params;
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>ESPAÇO DISPONÍVEL</Text>
        <Text style={styles.name}>{space.nome}</Text>
        <Text style={styles.type}>{space.tipo || 'Espaço escolar'}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.section}>Informações do espaço</Text>
        <Text style={styles.label}>Descrição</Text>
        <Text style={styles.value}>{space.descricao || 'Não há descrição cadastrada para este espaço.'}</Text>
        <View style={styles.divider} />
        <Text style={styles.label}>Capacidade</Text>
        <Text style={styles.value}>{space.capacidade || 'Não informada'} pessoas</Text>
        <View style={styles.divider} />
        <Text style={styles.label}>Orientações</Text>
        <Text style={styles.value}>{space.orientacoes || 'Utilize o espaço de forma responsável e deixe-o organizado após a atividade.'}</Text>
      </View>
      <AppButton title="Reservar este espaço  →" onPress={() => navigation.navigate('ReservationForm', { space })} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, paddingTop: 22, paddingBottom: 30, backgroundColor: colors.background, flexGrow: 1 },
  hero: { backgroundColor: colors.primaryDeep, padding: 23, borderRadius: 22, alignItems: 'flex-start' },
  heroIcon: { width: 48, height: 48, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.14)', alignItems: 'center', justifyContent: 'center', marginBottom: 17 },
  heroIconText: { color: '#fff', fontSize: 26 },
  eyebrow: { color: '#A9E7C5', fontSize: 9, fontWeight: '900', letterSpacing: 1.4 },
  name: { color: '#fff', fontSize: 24, fontWeight: '900', marginTop: 7 },
  type: { color: '#DCECE2', marginTop: 6, fontSize: 13 },
  info: { backgroundColor: colors.surface, borderRadius: 19, padding: 19, marginTop: 16, borderWidth: 1, borderColor: colors.border },
  section: { color: colors.text, fontSize: 16, fontWeight: '900', marginBottom: 6 },
  label: { color: colors.primary, fontWeight: '900', marginTop: 13, fontSize: 12 },
  value: { color: colors.text, lineHeight: 21, marginTop: 5, fontSize: 13 },
  divider: { height: 1, backgroundColor: colors.border, marginTop: 13 }
});
