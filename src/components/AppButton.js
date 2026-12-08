import React from 'react';
import { ActivityIndicator, Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../styles/theme';

export default function AppButton({ title, onPress, loading = false, variant = 'primary', disabled = false }) {
  const secondary = variant === 'secondary';
  const danger = variant === 'danger';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondary,
        danger && styles.danger,
        (disabled || loading) && styles.disabled,
        pressed && styles.pressed
      ]}
    >
      {loading ? <ActivityIndicator color={secondary ? colors.primary : '#fff'} /> :
        <Text style={[styles.label, secondary && styles.secondaryLabel]}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: colors.primary, minHeight: 54, borderRadius: 15, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, marginTop: 12, shadowColor: colors.shadow, shadowOpacity: 0.12, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 3 },
  secondary: { backgroundColor: colors.primaryLight, borderWidth: 1, borderColor: '#B9E2C9', shadowOpacity: 0, elevation: 0 },
  danger: { backgroundColor: colors.danger },
  label: { color: '#fff', fontWeight: '800', fontSize: 15, letterSpacing: 0.2 },
  secondaryLabel: { color: colors.primaryDark },
  disabled: { opacity: 0.55 },
  pressed: { opacity: 0.82, transform: [{ scale: 0.99 }] }
});
