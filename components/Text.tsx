import React from 'react';
import { StyleSheet, Text as RNText, TextInput as RNInput, TextInputProps, TextProps } from 'react-native';
import { colors, fonts } from '../lib/theme';
import { useTheme } from '../lib/theme-provider';

// Picks the right custom font file from fontWeight, since custom fonts ignore fontWeight on Android.
const resolve = (style: any) => {
  const f: any = { ...(StyleSheet.flatten(style) || {}) };
  if (f.color === '#211C20') f.color = colors.text;
  if (f.color === '#625B57') f.color = colors.muted;
  if (f.fontFamily) return f;
  const w = String(f.fontWeight ?? '400');
  const family = w === '800' || w === '900' ? fonts.extraBold : w === '700' || w === 'bold' ? fonts.bold
    : w === '600' ? fonts.medium : w === '500' ? fonts.regularM : fonts.body;
  return { ...f, fontFamily: family, fontWeight: undefined };
};

export function Text({ style, ...p }: TextProps) {
  useTheme();
  return <RNText {...p} style={resolve(style)} />;
}
export function TextInput({ style, ...p }: TextInputProps) {
  useTheme();
  return <RNInput {...p} style={resolve(style)} />;
}
