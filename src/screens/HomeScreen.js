import React from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import AppButton from '../components/AppButton';
import { logoutUser } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { colors } from '../styles/theme';

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.kicker}>IFSertãoPE · CAMPUS OURICURI</Text>
        <Text style={styles.greeting}>Olá, {user?.displayName?.split(' ')[0] || 'estudante'}!</Text>
        <Text style={styles.description}>Encontre o espaço ideal e faça sua reserva de forma simples.</Text>
      </View>
      <View style={styles.highlight}>
        <Text style={styles.highlightTitle}>Seu próximo espaço começa aqui.</Text>
        <Text style={styles.highlightText}>Consulte salas, laboratórios, quadra e auditório em um só lugar.</Text>
        <AppButton title="Explorar espaços" onPress={() => navigation.navigate('Espaços')} />
      </View>
      <Text style={styles.section}>Como funciona?</Text>
      <View style={styles.step}><Text style={styles.number}>01</Text><View style={{ flex: 1 }}><Text style={styles.stepTitle}>Escolha um espaço</Text><Text style={styles.stepText}>Confira capacidade e localização.</Text></View></View>
      <View style={styles.step}><Text style={styles.number}>02</Text><View style={{ flex: 1 }}><Text style={styles.stepTitle}>Selecione data e horário</Text><Text style={styles.stepText}>O sistema verifica a disponibilidade.</Text></View></View>
      <View style={styles.step}><Text style={styles.number}>03</Text><View style={{ flex: 1 }}><Text style={styles.stepTitle}>Pronto! Reserva confirmada</Text><Text style={styles.stepText}>Acompanhe tudo em Minhas reservas.</Text></View></View>
      <AppButton title="Sair da conta" variant="secondary" onPress={logoutUser} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: colors.background, flexGrow: 1, marginTop: 50},
  header: { backgroundColor: colors.primary, padding: 22, borderRadius: 18, marginBottom: 18 },
  kicker: { color: '#D8EADF', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  greeting: { color: '#fff', fontSize: 27, fontWeight: '800', marginTop: 12 },
  description: { color: '#E6F0E9', lineHeight: 21, marginTop: 7 },
  highlight: { backgroundColor: '#fff', borderRadius: 17, padding: 18, borderWidth: 1, borderColor: colors.border },
  highlightTitle: { color: colors.text, fontSize: 19, fontWeight: '800' },
  highlightText: { color: colors.muted, lineHeight: 20, marginTop: 7 },
  section: { color: colors.text, fontSize: 18, fontWeight: '800', marginTop: 24, marginBottom: 12 },
  step: { flexDirection: 'row', alignItems: 'center', padding: 14, backgroundColor: '#fff', borderRadius: 13, marginBottom: 9 },
  number: { color: colors.primary, fontSize: 21, fontWeight: '800', marginRight: 14 },
  stepTitle: { color: colors.text, fontWeight: '700' },
  stepText: { color: colors.muted, fontSize: 12, marginTop: 3 }
});
