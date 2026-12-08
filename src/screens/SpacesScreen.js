import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, View, StyleSheet } from 'react-native';
import SpaceCard from '../components/SpaceCard';
import { subscribeToSpaces } from '../services/spaceService';
import { colors } from '../styles/theme';

export default function SpacesScreen({ navigation }) {
  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubscribe = subscribeToSpaces((items) => {
      setSpaces(items);
      setLoading(false);
    }, () => {
      setError('Não foi possível carregar os espaços. Confira sua conexão e a configuração do Firestore.');
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.intro}>Consulte os ambientes disponíveis no campus e escolha onde deseja realizar sua atividade.</Text>
      {error ? <Text style={styles.empty}>{error}</Text> : null}
      <FlatList
        data={spaces}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <SpaceCard space={item} onPress={() => navigation.navigate('SpaceDetails', { space: item })} />}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum espaço cadastrado ainda. A equipe precisa cadastrar os ambientes na coleção espacos do Firestore.</Text>}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 18, paddingTop: 22, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  intro: { color: colors.muted, lineHeight: 21, marginBottom: 18, fontSize: 13 },
  empty: { color: colors.muted, textAlign: 'center', marginTop: 30, lineHeight: 21, paddingHorizontal: 15 }
});
