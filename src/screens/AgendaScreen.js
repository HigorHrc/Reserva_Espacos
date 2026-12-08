
import React, { useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    Text,
    View,
    StyleSheet
} from 'react-native';

import { subscribeToAllReservations } from '../services/reservationService';
import { colors } from '../styles/theme';

export default function AgendaScreen() {
    const [items, setItems] = useState([]);
    const agora = new Date();
    const hoje = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}-${String(agora.getDate()).padStart(2, '0')}`;
    useEffect(() => {
        const unsubscribe = subscribeToAllReservations(
            setItems,
            () => Alert.alert(
                'Erro',
                'Não foi possível carregar a agenda.'
            )
        );

        return unsubscribe;
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Agenda de Reservas</Text>

            <Text style={styles.subtitle}>
                Consulte quem reservou cada espaço da escola.
            </Text>

            <FlatList
                data={items.filter((item) => item.data >= hoje)}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <Text style={styles.empty}>
                        Ainda não existem reservas cadastradas.
                    </Text>
                }
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.row}>
                            <Text style={styles.space}>
                                {item.nomeEspaco}
                            </Text>

                            <Text style={styles.status}>
                                Confirmada
                            </Text>
                        </View>

                        <Text style={styles.date}>
                            {item.data} · {item.horarioInicio} às {item.horarioFim}
                        </Text>

                        <Text style={styles.responsible}>
                            Responsável: {item.nomeUsuario || 'Não informado'}
                        </Text>

                        <Text style={styles.purpose}>
                            Finalidade: {item.finalidade}
                        </Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 18
    },
    title: {
        fontSize: 23,
        fontWeight: '900',
        color: colors.primaryDark
    },
    subtitle: {
        color: colors.muted,
        marginTop: 7,
        marginBottom: 18,
        lineHeight: 20
    },
    list: {
        paddingBottom: 20
    },
    empty: {
        textAlign: 'center',
        color: colors.muted,
        marginTop: 40
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 18,
        marginBottom: 13
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8
    },
    space: {
        flex: 1,
        fontSize: 16,
        fontWeight: '800',
        color: colors.text
    },
    status: {
        color: colors.success,
        fontSize: 11,
        fontWeight: '800'
    },
    date: {
        color: colors.primary,
        fontWeight: '700',
        marginTop: 12
    },
    responsible: {
        color: colors.text,
        marginTop: 9,
        fontWeight: '700'
    },
    purpose: {
        color: colors.muted,
        marginTop: 5
    }
});
