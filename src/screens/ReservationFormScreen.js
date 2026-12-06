import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, Text, StyleSheet } from 'react-native';
import FormField from '../components/FormField';
import AppButton from '../components/AppButton';
import { useAuth } from '../context/AuthContext';
import { createReservation, updateReservation } from '../services/reservationService';
import { colors } from '../styles/theme';

function validDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}
function validTime(value) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export default function ReservationFormScreen({ route, navigation }) {
  const { user } = useAuth();
  const space = route.params?.space || null;
  const existing = route.params?.reservation || null;
  const [data, setData] = useState(existing?.data || '');
  const [inicio, setInicio] = useState(existing?.horarioInicio || '');
  const [fim, setFim] = useState(existing?.horarioFim || '');
  const [finalidade, setFinalidade] = useState(existing?.finalidade || '');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (existing) navigation.setOptions({ title: 'Editar reserva' });
  }, [existing, navigation]);

  async function save() {
    if (!space && !existing) return Alert.alert('Erro', 'Não foi possível identificar o espaço.');
    if (!validDate(data) || !validTime(inicio) || !validTime(fim) || inicio >= fim || !finalidade.trim()) {
      return Alert.alert('Confira os dados', 'Use data AAAA-MM-DD, horários HH:MM, horário final posterior ao inicial e informe a finalidade.');
    }

    const agora = new Date();
    const hoje =
      `${agora.getFullYear()}-` +
      `${String(agora.getMonth() + 1).padStart(2, '0')}-` +
      `${String(agora.getDate()).padStart(2, '0')}`;

    if (data < hoje) {
      return Alert.alert(
        'Data não permitida',
        'Não é possível realizar reservas em datas anteriores. Selecione hoje ou uma data futura.',
        [
          {
            text: 'Entendi',
            onPress: () => setData('')
          },
          {
            text: 'Cancelar',
            style: 'cancel'
          }
        ]
      );
    }
    const selectedSpace = space || { id: existing.espacoId, nome: existing.nomeEspaco };
    const payload = {
      usuarioId: user.uid,
      nomeUsuario: user.displayName || user.email,
      espacoId: selectedSpace.id,
      nomeEspaco: selectedSpace.nome,
      data,
      horarioInicio: inicio,
      horarioFim: fim,
      finalidade: finalidade.trim()
    };
    try {
      setLoading(true);
      if (existing) await updateReservation(existing.id, payload);
      else await createReservation(payload);
      Alert.alert('Reserva confirmada!', 'Seu horário foi reservado com sucesso.', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Não foi possível reservar', error.message || 'Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>{existing ? 'Atualize os dados da sua reserva' : `Reservar: ${space?.nome || existing?.nomeEspaco}`}</Text>
      <Text style={styles.helper}>A reserva é confirmada automaticamente quando não existe conflito de horário.</Text>
      <FormField label="Data (AAAA-MM-DD)" value={data} onChangeText={setData} placeholder="2026-12-01" />
      <FormField label="Horário de início (HH:MM)" value={inicio} onChangeText={setInicio} placeholder="14:00" />
      <FormField label="Horário de término (HH:MM)" value={fim} onChangeText={setFim} placeholder="16:00" />
      <FormField label="Finalidade da reserva" value={finalidade} onChangeText={setFinalidade} placeholder="Ex.: reunião, estudo em grupo..." />
      <AppButton title={existing ? 'Salvar alterações' : 'Confirmar reserva'} onPress={save} loading={loading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: colors.background, flexGrow: 1 },
  heading: { fontSize: 21, fontWeight: '800', color: colors.primaryDark },
  helper: { color: colors.muted, lineHeight: 20, marginTop: 7, marginBottom: 20 }
});
