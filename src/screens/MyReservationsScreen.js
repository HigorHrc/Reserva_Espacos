import React, { useEffect, useState } from 'react';
import { Alert, FlatList, Text, View, StyleSheet, Pressable } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { deleteReservation, subscribeToMyReservations } from '../services/reservationService';
import { colors } from '../styles/theme';

export default function MyReservationsScreen({ navigation }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribeToMyReservations(user.uid, setItems, () => {
      Alert.alert('Erro', 'Não foi possível carregar suas reservas.');
    });
    return unsubscribe;
  }, [user.uid]);

  function confirmDelete(item) {
    Alert.alert('Cancelar reserva', `Deseja excluir a reserva de ${item.nomeEspaco}?`, [
      { text: 'Voltar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: async () => {
        try { await deleteReservation(item.id); }
        catch { Alert.alert('Erro', 'Não foi possível cancelar a reserva.'); }
      }}
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.intro}>Aqui ficam as reservas realizadas pela sua conta.</Text>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Você ainda não possui reservas.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.row}><Text style={styles.name}>{item.nomeEspaco}</Text><Text style={styles.status}>Confirmada</Text></View>
            <Text style={styles.detail}>{item.data} · {item.horarioInicio} às {item.horarioFim}</Text>
            <Text style={styles.purpose}>{item.finalidade}</Text>
            <View style={styles.actions}>
              <Pressable onPress={() => navigation.navigate('ReservationEdit', { reservation: item })}><Text style={styles.edit}>Editar</Text></Pressable>
              <Pressable onPress={() => confirmDelete(item)}><Text style={styles.delete}>Excluir</Text></Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18, paddingTop: 22, backgroundColor: colors.background },
  intro: { color: colors.muted, marginBottom: 14, lineHeight: 20 },
  empty: { color: colors.muted, textAlign: 'center', marginTop: 40 },
  card: { backgroundColor: '#fff', borderRadius: 18, borderWidth: 1, borderColor: colors.border, padding: 17, marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  name: { color: colors.text, fontSize: 16, fontWeight: '800', flex: 1 },
  status: { color: colors.success, backgroundColor: '#E7F3EA', paddingHorizontal: 9, paddingVertical: 5, borderRadius: 20, fontSize: 10, fontWeight: '800' },
  detail: { color: colors.primary, marginTop: 10, fontWeight: '700' },
  purpose: { color: colors.muted, marginTop: 5 },
  actions: { flexDirection: 'row', gap: 22, marginTop: 16 },
  edit: { color: colors.primary, fontWeight: '800' },
  delete: { color: colors.danger, fontWeight: '800' }
});
