import React from 'react';
import { ScrollView, Text, View, StyleSheet, Pressable } from 'react-native';
import AppButton from '../components/AppButton';
import { logoutUser } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { colors } from '../styles/theme';

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.topline}>
        <View>
          <Text style={styles.kicker}>IFSERTÃOPE · CAMPUS OURICURI</Text>
          <Text style={styles.greeting}>Olá, {user?.displayName?.split(' ')[0] || 'estudante'}.</Text>
          <Text style={styles.subGreeting}>Que bom ter você por aqui.</Text>
        </View>
        <View style={styles.avatar}><Text style={styles.avatarText}>{(user?.displayName || 'E').charAt(0).toUpperCase()}</Text></View>
      </View>

      <View style={styles.hero}>
        <View style={styles.heroTag}><View style={styles.dot} /><Text style={styles.heroTagText}>RESERVAS SIMPLES E ORGANIZADAS</Text></View>
        <Text style={styles.heroTitle}>O espaço certo para suas ideias acontecerem.</Text>
        <Text style={styles.heroDescription}>Encontre ambientes disponíveis no campus e organize suas atividades em poucos passos.</Text>
        <AppButton title="Explorar espaços  →" onPress={() => navigation.navigate('Espaços')} />
        <View style={styles.heroDecoration}><Text style={styles.decorationText}>⌘</Text></View>
      </View>

      <View style={styles.sectionHeader}><Text style={styles.section}>Comece por aqui</Text><Text style={styles.sectionHint}>3 passos</Text></View>
      <View style={styles.step}>
        <View style={styles.numberBox}><Text style={styles.number}>01</Text></View>
        <View style={styles.stepContent}><Text style={styles.stepTitle}>Escolha um espaço</Text><Text style={styles.stepText}>Confira os ambientes disponíveis no campus.</Text></View>
      </View>
      <View style={styles.step}>
        <View style={styles.numberBox}><Text style={styles.number}>02</Text></View>
        <View style={styles.stepContent}><Text style={styles.stepTitle}>Defina data e horário</Text><Text style={styles.stepText}>Selecione o período desejado no calendário.</Text></View>
      </View>
      <View style={styles.step}>
        <View style={styles.numberBox}><Text style={styles.number}>03</Text></View>
        <View style={styles.stepContent}><Text style={styles.stepTitle}>Acompanhe sua reserva</Text><Text style={styles.stepText}>Consulte ou edite suas reservas quando precisar.</Text></View>
      </View>
      <Pressable onPress={logoutUser} style={styles.logout}><Text style={styles.logoutText}>Sair da conta</Text></Pressable>
      <Text style={styles.footer}>RESERVA ESCOLAR · IFSERTÃOPE</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 19, paddingTop: 24, paddingBottom: 30, backgroundColor: colors.background, flexGrow: 1 },
  topline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  kicker: { color: colors.primary, fontSize: 9, fontWeight: '900', letterSpacing: 1.3 },
  greeting: { color: colors.text, fontSize: 27, fontWeight: '900', marginTop: 8 },
  subGreeting: { color: colors.muted, fontSize: 13, marginTop: 3 },
  avatar: { width: 46, height: 46, borderRadius: 16, backgroundColor: colors.primaryLight, borderWidth: 1, borderColor: '#C9E8D5', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.primaryDark, fontSize: 19, fontWeight: '900' },
  hero: { backgroundColor: colors.primaryDeep, padding: 22, borderRadius: 23, marginBottom: 25, overflow: 'hidden' },
  heroTag: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#62D99B' },
  heroTagText: { color: '#A8E8C4', fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  heroTitle: { color: '#fff', fontSize: 25, fontWeight: '900', lineHeight: 31, marginTop: 18, maxWidth: '94%' },
  heroDescription: { color: '#D1E9DC', fontSize: 13, lineHeight: 20, marginTop: 10, maxWidth: '95%' },
  heroDecoration: { position: 'absolute', right: -13, top: 42, width: 100, height: 100, borderRadius: 32, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', transform: [{ rotate: '24deg' }], alignItems: 'center', justifyContent: 'center' },
  decorationText: { color: 'rgba(255,255,255,0.12)', fontSize: 70, fontWeight: '200' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  section: { color: colors.text, fontSize: 18, fontWeight: '900' },
  sectionHint: { color: colors.primary, fontSize: 11, fontWeight: '800' },
  step: { flexDirection: 'row', alignItems: 'center', padding: 14, backgroundColor: colors.surface, borderRadius: 16, marginBottom: 9, borderWidth: 1, borderColor: colors.border },
  numberBox: { width: 43, height: 43, borderRadius: 13, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center', marginRight: 13 },
  number: { color: colors.primary, fontSize: 14, fontWeight: '900' },
  stepContent: { flex: 1 },
  stepTitle: { color: colors.text, fontWeight: '800', fontSize: 13 },
  stepText: { color: colors.muted, fontSize: 11, marginTop: 4, lineHeight: 16 },
  logout: { alignItems: 'center', padding: 15, marginTop: 10 },
  logoutText: { color: colors.muted, fontWeight: '700', fontSize: 12 },
  footer: { color: '#A0ADA5', fontSize: 9, letterSpacing: 1.2, textAlign: 'center', marginTop: 6, fontWeight: '800' }
});
