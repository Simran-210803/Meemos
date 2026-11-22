import React from 'react';
import { TextInputProps, View } from 'react-native';
import { Text, TextInput } from './Text';
import { colors } from '../lib/theme';
import { useTheme } from '../lib/theme-provider';

export function Field({ label, error, hint, ...props }: TextInputProps & { label: string; error?: string; hint?: string }) {
  useTheme();
  return (
    <View style={{ gap: 6 }}>
      {label ? <Text style={{ fontWeight: '600', color: colors.text, fontSize: 14 }}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={colors.muted}
        {...props}
        style={[
          {
            backgroundColor: colors.card, borderWidth: 1, borderColor: error ? colors.velvet : colors.line, borderRadius: 10,
            paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: colors.text, outlineStyle: 'none',
          } as any,
          props.multiline ? { minHeight: 96, textAlignVertical: 'top' } : null,
        ]}
      />
      {hint && !error ? <Text style={{ color: colors.muted, fontSize: 13 }}>{hint}</Text> : null}
      {error ? <Text style={{ color: colors.velvet, fontSize: 13 }}>{error}</Text> : null}
    </View>
  );
}
