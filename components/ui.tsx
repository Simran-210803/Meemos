import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator, Animated, Image, Platform, Pressable, PressableProps, RefreshControl, ScrollView, StyleProp, StyleSheet,
  useWindowDimensions, View, ViewStyle,
} from 'react-native';
import { Text } from './Text';
import { colors, fonts, radius, typeColor } from '../lib/theme';
import { useTheme } from '../lib/theme-provider';
import { daysLeft, deadlineLabel, formatFee, typeLabel } from '../lib/format';
import { useStore } from '../lib/store';
import { EventItem, Person } from '../lib/types';

const APressable = Animated.createAnimatedComponent(Pressable);

/** Pressable with a quick native-feeling press animation (scale + dim). Drop-in replacement for Pressable. */
export function Press({ style, dim = 1, scaleTo = 0.97, onPressIn, onPressOut, ...rest }:
  Omit<PressableProps, 'style'> & { style?: StyleProp<ViewStyle>; dim?: number; scaleTo?: number }) {
  const v = useRef(new Animated.Value(1)).current;
  const go = (n: number) =>
    Animated.timing(v, { toValue: n, duration: n === 1 ? 140 : 70, useNativeDriver: Platform.OS !== 'web' }).start();
  const opacity = v.interpolate({ inputRange: [scaleTo, 1], outputRange: [0.88 * dim, dim] });
  return (
    <APressable
      {...rest}
      onPressIn={(e) => { go(scaleTo); onPressIn?.(e); }}
      onPressOut={(e) => { go(1); onPressOut?.(e); }}
      style={[style, { transform: [{ scale: v }], opacity }]}
    />
  );
}

export function Screen({ children, max = 1040 }: { children: React.ReactNode; max?: number }) {
  useTheme();
  const store = useStore();
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = async () => {
    setRefreshing(true);
    try { await store?.reload(); } finally { setRefreshing(false); }
  };
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.paper }}
      contentContainerStyle={s.screenInner}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
      refreshControl={store?.reload ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.velvet} colors={[colors.velvet]} /> : undefined}
    >
      <View style={[s.column, { maxWidth: max }]}>{children}</View>
    </ScrollView>
  );
}

/** Two columns on wide screens, one on phones. */
export function Grid({ children, cols = 2 }: { children: React.ReactNode; cols?: number }) {
  const { width } = useWindowDimensions();
  const n = width >= 820 ? cols : 1;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
      {React.Children.toArray(children).map((c, i) => (
        <View key={i} style={{ width: n === 1 ? '100%' : `${100 / n - 1.6}%` as any }}>{c}</View>
      ))}
    </View>
  );
}

/** Meemos wordmark with its tagline (matches the website logo). `light` is for dark surfaces. */
export function Logo({ light, size = 24, tagline = true }: { light?: boolean; size?: number; tagline?: boolean }) {
  const { isDark } = useTheme();
  const foreground = light || isDark ? '#F5F0E8' : colors.text;
  return (
    <View accessibilityLabel="Meemos" accessibilityRole="header" style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Image source={require('../assets/meemos-mark.png')} resizeMode="contain" style={{ width: size * 1.45, height: size * 1.45 }} />
      <View>
        <Text style={{ fontFamily: fonts.bold, fontSize: size, lineHeight: size * 1.05, letterSpacing: -size * 0.08, color: foreground }}>MEEMOS</Text>
        {tagline ? <Text style={{ fontFamily: fonts.mono, fontSize: Math.max(7, size * 0.29), letterSpacing: 0.8, marginTop: 3, color: light || isDark ? '#D9A0A7' : colors.velvet }}>ON STAGE. ON SCREEN.</Text> : null}
      </View>
    </View>
  );
}

/** Small mono caps label that sits above a heading (website "eyebrow"). */
export const Eyebrow = ({ children, light, style }: { children: React.ReactNode; light?: boolean; style?: object }) => (
  <Text style={[{ fontFamily: fonts.monoM, fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: light ? 'rgba(245,240,232,0.78)' : colors.muted }, style]}>{children}</Text>
);

/** Editorial section heading: mono eyebrow over a serif title, optional right-hand slot. */
export function SectionHead({ eyebrow, title, right }: { eyebrow?: string; title: string; right?: React.ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10, marginTop: 8 }}>
      <View style={{ gap: 5, flexShrink: 1 }}>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <Text style={{ fontFamily: fonts.display, fontSize: 27, lineHeight: 28, letterSpacing: -0.7, color: colors.text }}>{title}</Text>
      </View>
      {right}
    </View>
  );
}

export const H1 = ({ children }: { children: React.ReactNode }) => <Text style={s.h1}>{children}</Text>;
export const H2 = ({ children }: { children: React.ReactNode }) => <Text style={s.h2}>{children}</Text>;
export const Muted = ({ children, style }: { children: React.ReactNode; style?: object }) => (
  <Text style={[s.muted, style]}>{children}</Text>
);

type Tone = 'plain' | 'velvet' | 'brass' | 'ok' | 'warn' | 'dark';
export function Chip({ label, active, onPress, tone = 'plain' }: { label: string; active?: boolean; onPress?: () => void; tone?: Tone }) {
  const { isDark } = useTheme();
  // Resolve token values at render time. A module-level map would retain light-mode
  // backgrounds while Text resolves foreground colors from the current theme.
  const toneMap: Record<Tone, [string, string, string]> = {
    plain: [colors.card, colors.text, colors.line],
    velvet: [colors.velvetSoft, colors.velvet, colors.velvetSoft],
    brass: [colors.brassSoft, colors.brassText, colors.brassSoft],
    ok: [colors.okSoft, colors.ok, colors.okSoft],
    warn: [colors.warnSoft, colors.warn, colors.warnSoft],
    dark: [isDark ? 'rgba(255,255,255,0.1)' : colors.ink, isDark ? '#F5F0E8' : '#FFFFFF', isDark ? 'rgba(255,255,255,0.22)' : colors.ink],
  };
  const [bg, fg, bd] = active ? [colors.ink, '#fff', colors.ink] : toneMap[tone];
  return (
    <Press onPress={onPress} disabled={!onPress} scaleTo={0.94} style={[s.chip, { backgroundColor: bg, borderColor: bd }]}>
      <Text style={{ color: fg, fontSize: 13, fontWeight: '600' }}>{label}</Text>
    </Press>
  );
}

export const ChipRow = ({ children, style }: { children: React.ReactNode; style?: ViewStyle }) => (
  <View style={[{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, style]}>{children}</View>
);

export const Card = ({ children, style }: { children: React.ReactNode; style?: ViewStyle }) => {
  useTheme();
  return <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.line }, style]}>{children}</View>;
};

export function Button({ label, onPress, kind = 'primary', icon, small, loading, disabled }: {
  label: string; onPress?: () => void; kind?: 'primary' | 'secondary' | 'ghost' | 'danger'; icon?: keyof typeof Ionicons.glyphMap; small?: boolean; loading?: boolean; disabled?: boolean;
}) {
  useTheme();
  const bg = kind === 'primary' ? colors.velvet : kind === 'secondary' ? colors.slate : kind === 'danger' ? colors.velvetSoft : colors.card;
  const fg = kind === 'primary' || kind === 'secondary' ? '#fff' : kind === 'danger' ? colors.velvet : colors.text;
  return (
    <Press
      onPress={onPress}
      disabled={loading || disabled}
      dim={loading || disabled ? 0.6 : 1}
      style={[s.btn, small && { paddingVertical: 8, paddingHorizontal: 12 }, { backgroundColor: bg },
        kind === 'ghost' && { borderWidth: 1, borderColor: colors.line }]}
    >
      {loading ? <ActivityIndicator size="small" color={fg} /> : icon ? <Ionicons name={icon} size={small ? 14 : 16} color={fg} /> : null}
      <Text style={{ color: fg, fontWeight: '700', fontSize: small ? 13 : 15 }}>{label}</Text>
    </Press>
  );
}

/** Event card styled as a ticket: coloured stub with the deadline date, punched notches, details on the right. */
export function EventCard({ event, reason }: { event: EventItem; reason?: string }) {
  useTheme();
  const c = typeColor[event.type];
  const d = daysLeft(event.deadline);
  const dt = new Date(event.deadline + 'T12:00:00');
  return (
    <Link href={`/event/${event.id}`} asChild>
      <Press scaleTo={0.985}>
        <View style={[s.ticket, { backgroundColor: colors.card, borderColor: colors.line }]}>
          <View style={[s.stub, { backgroundColor: c }]}>
            <Text style={s.stubSmall}>Apply by</Text>
            <Text style={s.stubDay}>{dt.getDate()}</Text>
            <Text style={s.stubMonth}>{dt.toLocaleDateString('en-IN', { month: 'short' })}</Text>
          </View>
          <View style={[s.notch, { top: -8, backgroundColor: colors.paper, borderColor: colors.line }]} />
          <View style={[s.notch, { bottom: -8, backgroundColor: colors.paper, borderColor: colors.line }]} />
          <View style={s.ticketBody}>
            <Text style={{ color: c, fontFamily: fonts.monoM, fontSize: 11, letterSpacing: 1.2, textTransform: 'uppercase' }}>{typeLabel[event.type]}</Text>
            <Text style={[s.ticketTitle, { color: colors.text }]} numberOfLines={2}>{event.title}</Text>
            <Text style={{ color: colors.muted, fontFamily: fonts.mono, fontSize: 12, lineHeight: 18 }}>{event.organizer} · {event.city}</Text>
            <View style={s.ticketFoot}>
              <Text style={{ fontWeight: '700', color: colors.text, fontSize: 13 }}>{formatFee(event.fee)}</Text>
              <Text style={{ fontFamily: fonts.monoM, fontSize: 12, color: d <= 7 ? colors.velvet : colors.muted }}>{deadlineLabel(event.deadline)}</Text>
            </View>
            {reason ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                <Ionicons name="sparkles" size={12} color={colors.brass} />
                <Text style={{ color: colors.brassText, fontSize: 12, fontWeight: '600', flexShrink: 1 }} numberOfLines={1}>{reason}</Text>
              </View>
            ) : null}
          </View>
        </View>
      </Press>
    </Link>
  );
}

export function Avatar({ name, size = 44 }: { name: string; size?: number }) {
  useTheme();
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.velvet, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff', fontFamily: fonts.display, fontSize: size * 0.38 }}>{initials}</Text>
    </View>
  );
}

export function PersonCard({ person }: { person: Person }) {
  return (
    <Link href={`/person/${person.id}`} asChild>
      <Press scaleTo={0.985}>
        <Card style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
          <Avatar name={person.name} />
          <View style={{ flex: 1, gap: 2 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Text style={s.cardTitle}>{person.name}</Text>
              {person.verified ? <Ionicons name="checkmark-circle" size={16} color={colors.ok} /> : null}
            </View>
            <Text style={{ color: colors.muted, fontFamily: fonts.mono, fontSize: 12, lineHeight: 18 }}>{person.roles.join(', ')} · {person.city}</Text>
            <Text style={{ color: colors.text, fontSize: 13 }} numberOfLines={1}>{person.skills.slice(0, 3).join(', ')}</Text>
          </View>
        </Card>
      </Press>
    </Link>
  );
}

export function Loading() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.paper }}>
      <ActivityIndicator color={colors.velvet} />
    </View>
  );
}

export function Notice({ text, tone = 'warn' }: { text: string; tone?: 'warn' | 'ok' }) {
  const [bg, fg] = tone === 'ok' ? [colors.okSoft, colors.ok] : [colors.errorSoft, colors.error];
  return (
    <View style={{ backgroundColor: bg, borderRadius: 10, padding: 12 }}>
      <Text style={{ color: fg, fontSize: 14, lineHeight: 20 }}>{text}</Text>
    </View>
  );
}

export function Empty({ title, hint }: { title: string; hint: string }) {
  return (
    <View style={{ alignItems: 'center', padding: 32, gap: 4 }}>
      <Text style={[s.cardTitle, { textAlign: 'center' }]}>{title}</Text>
      <Muted style={{ textAlign: 'center' }}>{hint}</Muted>
    </View>
  );
}

const s = StyleSheet.create({
  screenInner: { alignItems: 'center', padding: 16, paddingBottom: 56 },
  column: { width: '100%', gap: 16 },
  h1: { fontFamily: fonts.displayBold, fontSize: 34, color: colors.text, lineHeight: 36, letterSpacing: -1.1 },
  h2: { fontFamily: fonts.display, fontSize: 24, color: colors.text, marginTop: 8, letterSpacing: -0.6 },
  muted: { color: colors.muted, fontSize: 14, lineHeight: 20 },
  chip: { paddingHorizontal: 13, paddingVertical: 7, borderRadius: radius.pill, borderWidth: 1 },
  card: { backgroundColor: colors.card, borderRadius: radius.md, padding: 16, borderWidth: 1, borderColor: colors.line, gap: 6 },
  cardTitle: { fontFamily: fonts.display, fontSize: 19, color: colors.text, lineHeight: 24, letterSpacing: -0.4 },
  btn: { flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', paddingVertical: 12, paddingHorizontal: 18, borderRadius: radius.sm },
  ticket: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1, borderColor: colors.line, overflow: 'hidden' },
  stub: { width: 78, alignItems: 'center', justifyContent: 'center', paddingVertical: 14, gap: 0 },
  stubSmall: { color: 'rgba(255,255,255,0.8)', fontSize: 11 },
  stubDay: { color: '#fff', fontFamily: fonts.displayBold, fontSize: 32, lineHeight: 38 },
  stubMonth: { color: '#fff', fontSize: 13, fontWeight: '700' },
  notch: { position: 'absolute', left: 78 - 8, width: 16, height: 16, borderRadius: 8, backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.line },
  ticketBody: { flex: 1, padding: 14, paddingLeft: 18, gap: 3 },
  ticketTitle: { fontFamily: fonts.display, fontSize: 19, lineHeight: 22, color: colors.text, letterSpacing: -0.3 },
  ticketFoot: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
});
