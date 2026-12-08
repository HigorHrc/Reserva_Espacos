import React, { useState } from 'react';
import { Alert, ScrollView, Text, Pressable, StyleSheet } from 'react-native';
import FormField from '../components/FormField';
import AppButton from '../components/AppButton';
import { registerUser } from '../services/authService';
import { colors } from '../styles/theme';

export default function RegisterScreen() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [perfil, setPerfil] = useState('aluno');
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!nome.trim() || !email.trim() || senha.length < 6) {
      return Alert.alert('Atenção', 'Informe nome, e-mail e senha com pelo menos 6 caracteres.');
    }
    try {
      setLoading(true);
      await registerUser({ nome, email, senha, perfil });
    } catch (error) {
      Alert.alert('Erro no cadastro', error.code === 'auth/email-already-in-use' ? 'Este e-mail já está cadastrado.' : 'Verifique os dados e tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Crie sua conta</Text>
      <Text style={styles.subtitle}>Cadastre-se para consultar e reservar os espaços da escola.</Text>
      <FormField label="Nome completo" value={nome} onChangeText={setNome} placeholder="Seu nome" />
      <FormField label="E-mail" value={email} onChangeText={setEmail} placeholder="seuemail@exemplo.com" keyboardType="email-address" autoCapitalize="none" />
      <FormField label="Senha (mínimo 6 caracteres)" value={senha} onChangeText={setSenha} placeholder="Crie uma senha" secureTextEntry autoCapitalize="none" />
      <Text style={styles.label}>Você é:</Text>
      <Pressable style={styles.choiceRow} onPress={() => setPerfil('aluno')}>
        <Text style={styles.choice}>{perfil === 'aluno' ? '◉' : '○'}  Aluno(a)</Text>
      </Pressable>
      <Pressable style={styles.choiceRow} onPress={() => setPerfil('servidor')}>
        <Text style={styles.choice}>{perfil === 'servidor' ? '◉' : '○'}  Servidor(a)</Text>
      </Pressable>
      <AppButton title="Finalizar cadastro" onPress={handleRegister} loading={loading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 22, paddingTop: 28, flexGrow: 1, backgroundColor: colors.background },
  title: { fontSize: 27, fontWeight: '900', color: colors.primaryDark, marginBottom: 7 },
  subtitle: { color: colors.muted, lineHeight: 20, marginBottom: 22 },
  label: { fontWeight: '700', color: colors.text, marginBottom: 8 },
  choiceRow: { paddingVertical: 8 },
  choice: { color: colors.text, fontSize: 15 }
});
