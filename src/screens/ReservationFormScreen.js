
import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
  StyleSheet
} from 'react-native';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import FormField from '../components/FormField';
import AppButton from '../components/AppButton';
import { useAuth } from '../context/AuthContext';
import { createReservation, updateReservation } from '../services/reservationService';
import { colors } from '../styles/theme';

function formatDate(value) {
  if (!value) return '';

  const [year, month, day] = value.split('-').map(Number);

  return new Date(year, month - 1, day).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
}

function dateToString(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function todayString() {
  return dateToString(new Date());
}

const HOUR_VALUES = Array.from(
  { length: 24 },
  (_, index) => String(index).padStart(2, '0')
);

const MINUTE_VALUES = Array.from(
  { length: 12 },
  (_, index) => String(index * 5).padStart(2, '0')
);

function TimeWheelColumn({ values, value, onChange }) {
  const scrollRef = React.useRef(null);
  const itemHeight = 44;

  useEffect(() => {
    const index = Math.max(0, values.indexOf(value));

    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({
        y: index * itemHeight,
        animated: false
      });
    });
  }, [value, values]);

  return (
    <View style={styles.wheelViewport}>
      <View
        pointerEvents="none"
        style={styles.wheelSelectedBand}
      />

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        snapToInterval={itemHeight}
        decelerationRate="fast"
        contentContainerStyle={styles.wheelContent}
        onMomentumScrollEnd={(event) => {
          const index = Math.max(
            0,
            Math.min(
              values.length - 1,
              Math.round(event.nativeEvent.contentOffset.y / itemHeight)
            )
          );

          onChange(values[index]);
        }}
        onScrollEndDrag={(event) => {
          const index = Math.max(
            0,
            Math.min(
              values.length - 1,
              Math.round(event.nativeEvent.contentOffset.y / itemHeight)
            )
          );

          onChange(values[index]);
        }}
      >
        {values.map((item) => (
          <View key={item} style={styles.wheelItem}>
            <Text
              style={[
                styles.wheelItemText,
                item === value && styles.wheelItemSelected
              ]}
            >
              {item}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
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

  const [iosPicker, setIosPicker] = useState(null);
  const [pickerValue, setPickerValue] = useState(new Date());

  const [timePicker, setTimePicker] = useState(null);
  const [draftHour, setDraftHour] = useState('08');
  const [draftMinute, setDraftMinute] = useState('00');

  useEffect(() => {
    if (existing) {
      navigation.setOptions({ title: 'Editar reserva' });
    }
  }, [existing, navigation]);

  const selectedDate = useMemo(() => {
    if (!data) return new Date();

    const [year, month, day] = data.split('-').map(Number);

    return new Date(year, month - 1, day);
  }, [data]);

  function openDatePicker() {
    const value = data ? selectedDate : new Date();

    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value,
        mode: 'date',
        minimumDate: new Date(new Date().setHours(0, 0, 0, 0)),
        onChange: (event, selected) => {
          if (event.type === 'set' && selected) {
            setData(dateToString(selected));
          }
        }
      });

      return;
    }

    setPickerValue(value);
    setIosPicker('date');
  }

  function openTimePicker(which) {
    const current = which === 'inicio' ? inicio : fim;
    const [hours, minutes] = (current || '08:00').split(':').map(Number);

    const totalMinutes = hours * 60 + minutes;
    const roundedMinutes = Math.round(totalMinutes / 5) * 5 % 1440;

    setDraftHour(
      String(Math.floor(roundedMinutes / 60)).padStart(2, '0')
    );

    setDraftMinute(
      String(roundedMinutes % 60).padStart(2, '0')
    );

    setTimePicker(which);
  }

  function confirmTimePicker() {
    const selected = `${draftHour}:${draftMinute}`;

    if (timePicker === 'inicio') {
      setInicio(selected);
    }

    if (timePicker === 'fim') {
      setFim(selected);
    }

    setTimePicker(null);
  }

  function confirmIosPicker() {
    if (iosPicker === 'date') {
      setData(dateToString(pickerValue));
    }

    setIosPicker(null);
  }

  async function save() {
    if (!space && !existing) {
      return Alert.alert(
        'Erro',
        'Não foi possível identificar o espaço.'
      );
    }

    if (!data || !inicio || !fim || inicio >= fim || !finalidade.trim()) {
      return Alert.alert(
        'Confira os dados',
        'Selecione a data, informe um intervalo válido e preencha a finalidade.'
      );
    }

    if (data < todayString()) {
      return Alert.alert(
        'Data não permitida',
        'Não é possível realizar reservas em datas anteriores. Selecione hoje ou uma data futura.'
      );
    }

    const selectedSpace = space || {
      id: existing.espacoId,
      nome: existing.nomeEspaco
    };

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

      if (existing) {
        await updateReservation(existing.id, payload);
      } else {
        await createReservation(payload);
      }

      Alert.alert(
        'Reserva confirmada!',
        'Seu horário foi reservado com sucesso.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack()
          }
        ]
      );
    } catch (error) {
      Alert.alert(
        'Não foi possível reservar',
        error.message || 'Tente novamente.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.introCard}>
          <View style={styles.iconCircle}>
            <Text style={styles.iconText}>⌑</Text>
          </View>

          <Text style={styles.eyebrow}>RESERVA DE ESPAÇO</Text>

          <Text style={styles.heading}>
            {existing ? 'Edite sua reserva' : 'Vamos reservar?'}
          </Text>

          <Text style={styles.helper}>
            {space?.nome ||
              existing?.nomeEspaco ||
              'Confira os dados e escolha quando precisa utilizar o espaço.'}
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>
            Quando você precisa?
          </Text>

          <Text style={styles.label}>Data da reserva</Text>

          <Pressable
            onPress={openDatePicker}
            style={({ pressed }) => [
              styles.selectField,
              pressed && styles.pressed
            ]}
          >

            <View style={styles.fieldContent}>
              <Text style={data ? styles.fieldValue : styles.fieldPlaceholder}>
                {data ? formatDate(data) : 'Selecionar data'}
              </Text>

              <Text style={styles.fieldHint}>
                Toque para abrir o calendário
              </Text>
            </View>

            <Text style={styles.chevron}>›</Text>
          </Pressable>

          <View style={styles.timeRow}>
            <View style={styles.timeColumn}>
              <Text style={styles.label}>Início</Text>

              <Pressable
                onPress={() => openTimePicker('inicio')}
                style={({ pressed }) => [
                  styles.timeField,
                  pressed && styles.pressed
                ]}
              >
                <Text style={styles.clockIcon}>◷</Text>

                <Text style={inicio ? styles.timeValue : styles.timePlaceholder}>
                  {inicio || '--:--'}
                </Text>
              </Pressable>
            </View>

            <View style={styles.timeSeparator}>
              <Text style={styles.separatorText}>ATÉ</Text>
            </View>

            <View style={styles.timeColumn}>
              <Text style={styles.label}>Término</Text>

              <Pressable
                onPress={() => openTimePicker('fim')}
                style={({ pressed }) => [
                  styles.timeField,
                  pressed && styles.pressed
                ]}
              >
                <Text style={styles.clockIcon}>◷</Text>

                <Text style={fim ? styles.timeValue : styles.timePlaceholder}>
                  {fim || '--:--'}
                </Text>
              </Pressable>
            </View>
          </View>

          <Text style={styles.note}>
            O horário de término deve ser posterior ao horário de início.
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>
            Detalhes da utilização
          </Text>

          <FormField
            label="Finalidade da reserva"
            value={finalidade}
            onChangeText={setFinalidade}
            placeholder="Ex.: reunião, estudo em grupo..."
          />

          <AppButton
            title={existing ? 'Salvar alterações' : 'Confirmar reserva'}
            onPress={save}
            loading={loading}
          />
        </View>

        <Text style={styles.footer}>
          RESERVA ESCOLAR · IFSERTÃOPE
        </Text>
      </ScrollView>

      {Platform.OS === 'ios' && iosPicker === 'date' && (
        <Modal
          transparent
          animationType="slide"
          visible
          onRequestClose={() => setIosPicker(null)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  Escolha a data
                </Text>

                <Pressable onPress={() => setIosPicker(null)}>
                  <Text style={styles.cancelText}>Cancelar</Text>
                </Pressable>
              </View>

              <DateTimePicker
                value={pickerValue}
                mode="date"
                display="spinner"
                minimumDate={new Date(new Date().setHours(0, 0, 0, 0))}
                onChange={(event, selected) => {
                  if (selected) setPickerValue(selected);
                }}
                locale="pt-BR"
              />

              <AppButton
                title="Confirmar seleção"
                onPress={confirmIosPicker}
              />
            </View>
          </View>
        </Modal>
      )}

      <Modal
        transparent
        animationType="slide"
        visible={!!timePicker}
        onRequestClose={() => setTimePicker(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {timePicker === 'inicio'
                  ? 'Horário de início'
                  : 'Horário de término'}
              </Text>

              <Pressable onPress={() => setTimePicker(null)}>
                <Text style={styles.cancelText}>Cancelar</Text>
              </Pressable>
            </View>

            <Text style={styles.wheelHint}>
              Deslize as colunas para escolher o horário
            </Text>

            <View style={styles.wheelContainer}>
              <View style={styles.wheelColumn}>
                <Text style={styles.wheelLabel}>HORA</Text>

                <TimeWheelColumn
                  values={HOUR_VALUES}
                  value={draftHour}
                  onChange={setDraftHour}
                />
              </View>

              <Text style={styles.wheelColon}>:</Text>

              <View style={styles.wheelColumn}>
                <Text style={styles.wheelLabel}>MINUTOS</Text>

                <TimeWheelColumn
                  values={MINUTE_VALUES}
                  value={draftMinute}
                  onChange={setDraftMinute}
                />
              </View>
            </View>

            <View style={styles.wheelPreview}>
              <Text style={styles.wheelPreviewLabel}>
                HORÁRIO SELECIONADO
              </Text>

              <Text style={styles.wheelPreviewValue}>
                {draftHour}:{draftMinute}
              </Text>
            </View>

            <AppButton
              title="Confirmar horário"
              onPress={confirmTimePicker}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    paddingBottom: 30,
    backgroundColor: colors.background,
    flexGrow: 1
  },

  introCard: {
    backgroundColor: colors.primaryDeep,
    padding: 22,
    borderRadius: 22,
    marginBottom: 16,
    overflow: 'hidden'
  },

  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16
  },

  iconText: {
    color: '#fff',
    fontSize: 25
  },

  eyebrow: {
    color: '#A9E7C5',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5
  },

  heading: {
    color: '#fff',
    fontSize: 25,
    fontWeight: '800',
    marginTop: 7
  },

  helper: {
    color: '#D4E9DD',
    lineHeight: 20,
    marginTop: 6
  },

  formCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border
  },

  sectionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 16
  },

  label: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 13,
    marginBottom: 8
  },

  selectField: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    marginBottom: 18
  },

  fieldIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },

  fieldIconText: {
    color: colors.primary,
    fontSize: 23,
    fontWeight: '700'
  },

  fieldContent: {
    flex: 1
  },

  fieldValue: {
    color: colors.text,
    fontWeight: '800',
    fontSize: 14,
    textTransform: 'capitalize'
  },

  fieldPlaceholder: {
    color: colors.muted,
    fontWeight: '700',
    fontSize: 14
  },

  fieldHint: {
    color: colors.muted,
    fontSize: 11,
    marginTop: 3
  },

  chevron: {
    color: colors.primary,
    fontSize: 27,
    marginLeft: 8
  },

  timeRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 9
  },

  timeColumn: {
    flex: 1
  },

  timeField: {
    minHeight: 58,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },

  clockIcon: {
    color: colors.primary,
    fontSize: 22
  },

  timeValue: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800'
  },

  timePlaceholder: {
    color: colors.muted,
    fontSize: 20,
    fontWeight: '700'
  },

  timeSeparator: {
    paddingBottom: 20
  },

  separatorText: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1
  },

  note: {
    color: colors.muted,
    fontSize: 11,
    marginTop: 9
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 22
  },

  footer: {
    color: colors.muted,
    fontSize: 9,
    letterSpacing: 1.4,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 20
  },

  pressed: {
    opacity: 0.72
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(5,25,16,0.42)'
  },

  modalCard: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 30
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12
  },

  modalTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800'
  },

  cancelText: {
    color: colors.primary,
    fontWeight: '700'
  },

  wheelHint: {
    color: colors.muted,
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 12
  },

  wheelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 16
  },

  wheelColumn: {
    flex: 1,
    alignItems: 'center'
  },

  wheelLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 8
  },

  wheelViewport: {
    height: 220,
    width: '100%',
    overflow: 'hidden',
    position: 'relative'
  },

  wheelContent: {
    paddingVertical: 88
  },

  wheelSelectedBand: { 
    position: 'absolute', 
    zIndex: 1, 
    top: 88, 
    left: 0, 
    right: 0, 
    height: 44, 
    borderRadius: 12, 
    backgroundColor: 'transparent', 
    borderTopWidth: 1, 
    borderBottomWidth: 1, 
    borderColor: colors.primary },

  wheelItem: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center'
  },

  wheelItemText: {
    color: colors.muted,
    fontSize: 20,
    fontWeight: '600'
  },

  wheelItemSelected: {
    color: colors.primaryDeep,
    fontSize: 24,
    fontWeight: '900'
  },

  wheelColon: {
    color: colors.primaryDeep,
    fontSize: 28,
    fontWeight: '900',
    marginTop: 18
  },

  wheelPreview: {
    backgroundColor: colors.primaryLight,
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    marginBottom: 16
  },

  wheelPreviewLabel: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1
  },

  wheelPreviewValue: {
    color: colors.primaryDeep,
    fontSize: 26,
    fontWeight: '900',
    marginTop: 3
  }
});
