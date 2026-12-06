import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, View, StyleSheet } from 'react-native';
import FormField from '../components/FormField';
import AppButton from '../components/AppButton';
import { loginUser } from '../services/authService';
import { colors } from '../styles/theme';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email.trim() || !senha) return Alert.alert('Atenção', 'Preencha e-mail e senha.');
    try {
      setLoading(true);
      await loginUser(email, senha);
    } catch (error) {
      Alert.alert('Não foi possível entrar', 'Confira seu e-mail e senha e tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.brand}>
          <Text style={styles.title}>Reserva Escolar</Text>
          <Text style={styles.subtitle}>Organize seus espaços. Aproveite melhor seu campus.</Text>
        </View>
        <View style={styles.panel}>
          <Text style={styles.heading}>Bem-vindo(a)!</Text>
          <Text style={styles.helper}>Entre com sua conta institucional ou pessoal cadastrada.</Text>
          <FormField label="E-mail" value={email} onChangeText={setEmail} placeholder="seuemail@exemplo.com" keyboardType="email-address" autoCapitalize="none" />
          <FormField label="Senha" value={senha} onChangeText={setSenha} placeholder="Digite sua senha" secureTextEntry autoCapitalize="none" />
          <AppButton title="Entrar" onPress={handleLogin} loading={loading} />
          <AppButton title="Criar uma conta" variant="secondary" onPress={() => navigation.navigate('Register')} />
        </View>
        <Text style={styles.footer}>Reserva Escolar · IFSertãoPE</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 22, backgroundColor: colors.background },
  brand: { alignItems: 'center', marginBottom: 28 },
  title: { color: colors.primaryDark, fontSize: 27, fontWeight: '800' },
  subtitle: { color: colors.muted, textAlign: 'center', marginTop: 7, lineHeight: 20 },
  panel: { backgroundColor: '#fff', padding: 20, borderRadius: 18, borderWidth: 1, borderColor: colors.border },
  heading: { color: colors.text, fontSize: 21, fontWeight: '800' },
  helper: { color: colors.muted, marginTop: 5, marginBottom: 20, lineHeight: 19 },
  footer: { textAlign: 'center', color: colors.muted, marginTop: 22, fontSize: 12 }
});
