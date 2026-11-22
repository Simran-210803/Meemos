import { Feather, Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated, Modal, Pressable, ScrollView, StyleProp, Text, TextInput, TextInputProps, TextProps, TextStyle, View,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { F, tx, useTheme } from './theme';

/* ------------------------------------------------------------------ text */

export function Txt({ style, ...p }: TextProps) {
  const t = useTheme();
  return <Text {...p} style={[{ color: t.charcoal, fontFamily: F.sans }, style]} />;
}
/** Nested italic serif accent used inside headings (<em> in the prototype). */
export const Em = ({ children }: { children: React.ReactNode }) => <Text style={{ fontFamily: F.serifI }}>{children}</Text>;
export const B = ({ children }: { children: React.ReactNode }) => <Text style={{ fontFamily: F.sansB }}>{children}</Text>;

export function Eyebrow({ children, style }: { children: React.ReactNode; style?: StyleProp<TextStyle> }) {
  return <Txt style={[tx(F.monoM, 9, 1.4, 0.13), { textTransform: 'uppercase' }, style]}>{children}</Txt>;
}

/** Heading — every h1/h2/h3 in the prototype has letter-spacing -0.04em. */
export function H({ size, lh, family = F.sans, style, children }: {
  size: number; lh?: number; family?: string; style?: StyleProp<TextStyle>; children: React.ReactNode;
}) {
  return <Txt style={[tx(family, size, lh, -0.04), style]}>{children}</Txt>;
}

/* ----------------------------------------------------------------- icons */

export type IconName =
  | 'home' | 'search' | 'calendar' | 'briefcase' | 'user' | 'bell' | 'sparkle' | 'arrow' | 'back' | 'plus'
  | 'bookmark' | 'location' | 'check' | 'settings' | 'share' | 'filter' | 'close' | 'image' | 'users' | 'eye' | 'clock';

const FEATHER: Record<Exclude<IconName, 'sparkle'>, string> = {
  home: 'home', search: 'search', calendar: 'calendar', briefcase: 'briefcase', user: 'user', bell: 'bell',
  arrow: 'arrow-right', back: 'arrow-left', plus: 'plus', bookmark: 'bookmark', location: 'map-pin', check: 'check',
  settings: 'settings', share: 'share-2', filter: 'sliders', close: 'x', image: 'image', users: 'users', eye: 'eye',
  clock: 'clock',
};

export function Icon({ name, size = 21, color, filled }: { name: IconName; size?: number; color?: string; filled?: boolean }) {
  const t = useTheme();
  const c = color ?? t.charcoal;
  if (name === 'sparkle') return <Ionicons name="sparkles-outline" size={size} color={c} />;
  if (name === 'bookmark' && filled) return <Ionicons name="bookmark" size={size} color={c} />;
  return <Feather name={FEATHER[name] as any} size={size} color={c} />;
}

/* --------------------------------------------------------------- buttons */

export function IconBtn({ name, onPress, glass, bordered, selected, label, filled }: {
  name: IconName; onPress?: () => void; glass?: boolean; bordered?: boolean; selected?: boolean; label?: string; filled?: boolean;
}) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={label ?? name} onPress={onPress} hitSlop={6}
      style={{
        width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center',
        backgroundColor: glass ? 'rgba(33,28,32,0.45)' : selected ? 'rgba(118,43,58,0.1)' : 'transparent',
        borderWidth: bordered ? 1 : 0, borderColor: t.line,
      }}
    >
      <Icon name={name} filled={filled} color={glass ? '#fff' : selected ? t.burgundy : t.charcoal} />
    </Pressable>
  );
}

export function PrimaryBtn({ label, onPress, light, icon = 'arrow', children, style }: {
  label?: string; onPress?: () => void; light?: boolean; icon?: IconName | null; children?: React.ReactNode; style?: StyleProp<ViewStyle>;
}) {
  const t = useTheme();
  const fg = light ? t.charcoal : '#fff';
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
      style={({ pressed }) => [{
        minHeight: 56, paddingHorizontal: 20, borderRadius: 11, flexDirection: 'row', alignItems: 'center',
        justifyContent: 'space-between', gap: 18,
        backgroundColor: light ? '#F5F0E8' : pressed ? t.btnPressed : t.btn,
        transform: [{ scale: pressed ? 0.98 : 1 }],
      }, style]}
    >
      {children ?? <Text style={{ ...tx(F.sansSB, 14), color: fg }}>{label}</Text>}
      {icon && !children ? <Icon name={icon} color={fg} /> : null}
    </Pressable>
  );
}

export function OutlineBtn({ label, onPress, icon, style, grow }: {
  label: string; onPress?: () => void; icon?: IconName; style?: StyleProp<ViewStyle>; grow?: boolean;
}) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="button" onPress={onPress}
      style={({ pressed }) => [{
        minHeight: 48, paddingHorizontal: 18, borderRadius: 10, borderWidth: 1, borderColor: t.charcoal,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9, opacity: pressed ? 0.7 : 1,
        ...(grow ? { alignSelf: 'stretch' as const } : null),
      }, style]}
    >
      {icon ? <Icon name={icon} size={18} /> : null}
      <Txt style={tx(F.sansSB, 14)}>{label}</Txt>
    </Pressable>
  );
}

export function TextBtn({ label, onPress, style, textStyle }: {
  label: string; onPress?: () => void; style?: StyleProp<ViewStyle>; textStyle?: StyleProp<TextStyle>;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={8} style={style}>
      <Txt style={[tx(F.sans, 11), { textDecorationLine: 'underline' }, textStyle]}>{label}</Txt>
    </Pressable>
  );
}

/* ------------------------------------------------------------ gradients */

/** Vertical fade built from stacked bands (no native gradient module → works everywhere, incl. Expo Go). */
export function Scrim({ rgb = '20,12,15', from = 0, to = 0.8, start = 0, end = 1, steps = 32 }: {
  rgb?: string; from?: number; to?: number; start?: number; end?: number; steps?: number;
}) {
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: `${start * 100}%`, bottom: `${(1 - end) * 100}%` }}>
      {Array.from({ length: steps }, (_, i) => {
        const o = from + (to - from) * ((i + 0.5) / steps);
        return <View key={i} style={{ flex: 1, backgroundColor: `rgba(${rgb},${Math.max(0, o).toFixed(3)})` }} />;
      })}
    </View>
  );
}

/* --------------------------------------------------------------- layout */

export function Logo({ light }: { light?: boolean }) {
  const t = useTheme();
  const c = light ? '#fcfaf7' : t.charcoal;
  return (
    <View accessibilityLabel="Meemos" style={{ alignSelf: 'flex-start' }}>
      <Text style={{ fontFamily: F.sansB, fontSize: 24, lineHeight: 22, letterSpacing: -1.92, color: c }}>Meemos</Text>
      <Text style={{ fontFamily: F.mono, fontSize: 6, lineHeight: 6, letterSpacing: 0.72, color: c, marginTop: 6, textTransform: 'uppercase' }}>On Stage. On Screen.</Text>
    </View>
  );
}

export function TopBar({ title, onBack, action }: { title?: string; onBack?: () => void; action?: React.ReactNode }) {
  const t = useTheme();
  const ins = useSafeAreaInsets();
  return (
    <View style={{ minHeight: 76 + ins.top, paddingTop: 16 + ins.top, paddingBottom: 10, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: t.ivory }}>
      <View style={{ flex: 1, alignItems: 'flex-start' }}>
        {onBack ? <IconBtn name="back" onPress={onBack} label="Go back" /> : <Logo />}
      </View>
      {title ? <Txt style={tx(F.sansSB, 14)}>{title}</Txt> : null}
      <View style={{ flex: 1, alignItems: 'flex-end' }}>{action}</View>
    </View>
  );
}

/** Scrolling page body. `nav` adds room for the bottom nav; `sticky` for a sticky action bar. */
export function Screen({ children, nav, sticky, bg, contentStyle }: {
  children: React.ReactNode; nav?: boolean; sticky?: boolean; bg?: string; contentStyle?: StyleProp<ViewStyle>;
}) {
  const t = useTheme();
  const ins = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: bg ?? t.ivory }}
      contentContainerStyle={[{ flexGrow: 1, paddingBottom: (nav ? 104 : sticky ? 92 : 0) + ins.bottom }, contentStyle]}
      keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}

/** Pinned action bar with a soft fade into the page colour. */
export function StickyAction({ children, split }: { children: React.ReactNode; split?: boolean }) {
  const t = useTheme();
  const ins = useSafeAreaInsets();
  const rgb = t.isDark ? '23,20,22' : '245,240,232';
  return (
    <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
      <View style={{ height: 26 }}><Scrim rgb={rgb} from={0} to={1} /></View>
      <View style={{ backgroundColor: t.ivory, paddingHorizontal: 20, paddingBottom: Math.max(14, ins.bottom), flexDirection: split ? 'row' : 'column', gap: 10 }}>
        {children}
      </View>
    </View>
  );
}

export function Progress({ pct }: { pct: number }) {
  const t = useTheme();
  return (
    <View style={{ height: 2, backgroundColor: t.isDark ? '#3a3236' : '#ded8d0' }}>
      <View style={{ height: 2, width: `${pct}%`, backgroundColor: t.burgundy }} />
    </View>
  );
}

export function SectionHead({ eyebrow, title, action, onAction, pad = true }: {
  eyebrow?: string; title: string; action?: string; onAction?: () => void; pad?: boolean;
}) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 18, paddingRight: pad ? 0 : 0 }}>
      <View>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <H size={27} lh={1} family={F.serif} style={{ marginTop: 5 }}>{title}</H>
      </View>
      {action ? (
        <Pressable onPress={onAction} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }} hitSlop={8}>
          <Txt style={tx(F.sansSB, 10)}>{action}</Txt>
          <Icon name="arrow" size={16} />
        </Pressable>
      ) : null}
    </View>
  );
}

export function ResultMeta({ left, right }: { left: string; right?: string }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 }}>
      <Eyebrow>{left}</Eyebrow>
      {right ? <Txt style={{ ...tx(F.sans, 9), color: t.mute }}>{right}</Txt> : null}
    </View>
  );
}

/** Horizontal pill row (".chips"). */
export function Chips({ items, value, onChange, pad }: { items: string[]; value: string; onChange: (v: string) => void; pad?: boolean }) {
  const t = useTheme();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: pad ? 0 : 18, flexGrow: 0 }}
      contentContainerStyle={{ gap: 7, paddingHorizontal: pad ? 20 : 0, paddingBottom: pad ? 20 : 0 }}>
      {items.map((c) => {
        const on = value === c;
        return (
          <Pressable key={c} onPress={() => onChange(c)} style={{ minHeight: 34, paddingHorizontal: 15, borderRadius: 30, borderWidth: 1, borderColor: on ? t.charcoal : t.line, backgroundColor: on ? t.charcoal : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
            <Txt style={{ ...tx(F.sans, 10), color: on ? t.ivory : t.charcoal }}>{c}</Txt>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

export function Tags({ items, size = 8, pad = '5px 7px' }: { items: string[]; size?: number; pad?: string }) {
  const t = useTheme();
  const [py, px] = pad.replace(/px/g, '').split(' ').map(Number);
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: size > 9 ? 7 : 5 }}>
      {items.map((x) => (
        <View key={x} style={{ borderWidth: 1, borderColor: t.line, paddingVertical: py, paddingHorizontal: px }}>
          <Txt style={tx(F.sans, size)}>{x}</Txt>
        </View>
      ))}
    </View>
  );
}

export function Toggle({ label, note, initial = false }: { label: string; note?: string; initial?: boolean }) {
  const t = useTheme();
  const [on, setOn] = useState(initial);
  return (
    <Pressable accessibilityRole="switch" accessibilityState={{ checked: on }} onPress={() => setOn(!on)}
      style={{ minHeight: 70, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: t.line }}>
      <View style={{ gap: 5, flex: 1, paddingRight: 12 }}>
        <Txt style={tx(F.sansB, 12)}>{label}</Txt>
        {note ? <Txt style={{ ...tx(F.sans, 10), color: t.mute }}>{note}</Txt> : null}
      </View>
      <Switch on={on} />
    </Pressable>
  );
}
export function Switch({ on }: { on: boolean }) {
  const t = useTheme();
  return (
    <View style={{ width: 43, height: 24, borderRadius: 20, padding: 3, backgroundColor: on ? t.btn : '#c9c2ba' }}>
      <View style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: '#fff', transform: [{ translateX: on ? 19 : 0 }] }} />
    </View>
  );
}

/* --------------------------------------------------------------- forms */

export function FieldLabel({ label, children, style }: { label: string; children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ gap: 8 }, style]}>
      <Txt style={{ ...tx(F.monoM, 9, undefined, 0.1), textTransform: 'uppercase' }}>{label}</Txt>
      {children}
    </View>
  );
}

export function Input(p: TextInputProps & { rows?: number }) {
  const t = useTheme();
  const { rows, style, ...rest } = p;
  return (
    <TextInput
      placeholderTextColor={t.sec}
      multiline={!!rows}
      {...rest}
      style={[{
        borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, borderRadius: 9, padding: 12,
        ...tx(F.sans, 14), color: t.charcoal,
      }, rows ? { minHeight: rows * 22 + 24, textAlignVertical: 'top' as const } : null, style]}
    />
  );
}

export function Field({ label, style, ...p }: TextInputProps & { label: string; rows?: number; style?: StyleProp<ViewStyle> }) {
  return <FieldLabel label={label} style={style}><Input {...p} /></FieldLabel>;
}

export function Select({ value, options, onChange, compact }: { value: string; options: string[]; onChange: (v: string) => void; compact?: boolean }) {
  const t = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Pressable onPress={() => setOpen(true)} style={{ borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, borderRadius: 9, padding: compact ? 9 : 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <Txt style={tx(F.sans, compact ? 9 : 14)} numberOfLines={1}>{value}</Txt>
        <Feather name="chevron-down" size={16} color={t.charcoal} />
      </Pressable>
      <Sheet visible={open} onClose={() => setOpen(false)}>
        <View style={{ padding: 20, paddingBottom: 30 }}>
          {options.map((o) => (
            <Pressable key={o} onPress={() => { onChange(o); setOpen(false); }} style={{ paddingVertical: 15, borderBottomWidth: 1, borderColor: t.line, flexDirection: 'row', justifyContent: 'space-between' }}>
              <Txt style={tx(o === value ? F.sansB : F.sans, 14)}>{o}</Txt>
              {o === value ? <Icon name="check" size={18} color={t.burgundy} /> : null}
            </Pressable>
          ))}
        </View>
      </Sheet>
    </>
  );
}

/** Bottom sheet (backdrop + rounded panel). */
export function Sheet({ visible, onClose, children }: { visible: boolean; onClose: () => void; children: React.ReactNode }) {
  const t = useTheme();
  const ins = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <Pressable onPress={onClose} style={{ flex: 1, backgroundColor: 'rgba(33,28,32,0.46)', justifyContent: 'flex-end', alignItems: 'center' }}>
        <Pressable onPress={() => {}} style={{ width: '100%', maxWidth: 480, maxHeight: '88%', backgroundColor: t.ivory, borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingBottom: ins.bottom }}>
          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>{children}</ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

/* ------------------------------------------------------------- misc */

export function Pulse({ children, style }: { children?: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const v = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const a = Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 0.45, duration: 600, useNativeDriver: true }),
      Animated.timing(v, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]));
    a.start();
    return () => a.stop();
  }, [v]);
  return <Animated.View style={[{ opacity: v }, style]}>{children}</Animated.View>;
}

export const shadow = (o = 0.05): ViewStyle => ({
  shadowColor: '#211c20', shadowOpacity: o, shadowRadius: 12, shadowOffset: { width: 0, height: 8 }, elevation: o > 0.1 ? 6 : 1,
});

export { Pic } from './pic';
