import React from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import AppButton from '../components/AppButton';
import { colors } from '../styles/theme';

export default function SpaceDetailsScreen({ route, navigation }) {
  const { space } = route.params;
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.hero}><Text style={styles.name}>{space.nome}</Text><Text style={styles.type}>{space.tipo || 'Espaço escolar'}</Text></View>
      <View style={styles.info}>
        <Text style={styles.label}>Descrição</Text>
        <Text style={styles.value}>{space.descricao || 'Não há descrição cadastrada para este espaço.'}</Text>
        <Text style={styles.label}>Localização</Text>
        <Text style={styles.value}>{space.localizacao || 'Não informada'}</Text>
        <Text style={styles.label}>Capacidade</Text>
        <Text style={styles.value}>{space.capacidade || 'Não informada'} pessoas</Text>
        <Text style={styles.label}>Orientações</Text>
        <Text style={styles.value}>{space.orientacoes || 'Utilize o espaço de forma responsável e deixe-o organizado após a atividade.'}</Text>
      </View>
      <AppButton title="Reservar este espaço" onPress={() => navigation.navigate('ReservationForm', { space })} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {padding: 18, paddingTop: 30, paddingBottom: 25, backgroundColor: colors.background, flexGrow: 1},
  hero: { backgroundColor: colors.primary, padding: 24, borderRadius: 18, alignItems: 'center' },
  name: { color: '#fff', fontSize: 23, fontWeight: '800', textAlign: 'center', marginTop: 10 },
  type: { color: '#DCECE2', marginTop: 5 },
  info: { backgroundColor: '#fff', borderRadius: 16, padding: 18, marginTop: 16, borderWidth: 1, borderColor: colors.border },
  label: { color: colors.primary, fontWeight: '800', marginTop: 12 },
  value: { color: colors.text, lineHeight: 21, marginTop: 5 }
});
