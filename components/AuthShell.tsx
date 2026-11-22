import React, { useEffect, useRef } from 'react';
import { Animated, Easing, ImageBackground, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from './Text';
import { Logo } from './ui';
import { colors, fonts } from '../lib/theme';

const DANCER = 'https://images.unsplash.com/photo-1529229504105-4ea795dcbf59?auto=format&fit=crop&w=1600&q=85';

/** Slow "breathing" light, like stage light caught in a long exposure. */
function Glow({ color, size, style, delay = 0 }: { color: string; size: number; style: object; delay?: number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 1, duration: 6500, delay, easing: Easing.inOut(Easing.sin), useNativeDriver: Platform.OS !== 'web' }),
      Animated.timing(v, { toValue: 0, duration: 6500, easing: Easing.inOut(Easing.sin), useNativeDriver: Platform.OS !== 'web' }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [v, delay]);
  return (
    <Animated.View
      pointerEvents="none"
      style={[{
        position: 'absolute', width: size, height: size, borderRadius: size / 2, backgroundColor: color,
        opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1] }),
        transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1.12] }) }],
      }, style]}
    />
  );
}

/** Cinematic backdrop: the dancer photo, darkened, with a vignette and soft warm glows. */
function Backdrop() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <ImageBackground source={{ uri: DANCER }} resizeMode="cover" style={StyleSheet.absoluteFill} imageStyle={{ opacity: 0.55 }} />
      <Glow color="rgba(193,138,74,0.16)" size={520} style={{ top: -160, left: -140 }} />
      <Glow color="rgba(118,43,58,0.30)" size={620} style={{ bottom: -240, right: -180 }} delay={2000} />
      {/* vignette: darken top, bottom and overall so the card stays the focus */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(33,28,32,0.58)' }]} />
      <View style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '28%', backgroundColor: 'rgba(23,20,22,0.55)' }} />
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '35%', backgroundColor: 'rgba(23,20,22,0.6)' }} />
    </View>
  );
}

export function AuthShell({ title, subtitle, badge, children, footer }: {
  title: string; subtitle?: string; badge?: string; children: React.ReactNode; footer?: React.ReactNode;
}) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.ink }}>
      <Backdrop />
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }} keyboardShouldPersistTaps="handled">
        <View style={{ width: '100%', maxWidth: 440, gap: 22 }}>
          <View style={{ gap: 6 }}>
            <Logo light size={38} />
            <Text style={{ color: 'rgba(245,240,232,0.78)', fontSize: 15 }}>Theatre, film and performing arts, in one place.</Text>
          </View>
          <View style={{ backgroundColor: colors.paper, borderRadius: 20, padding: 22, gap: 14 }}>
            {badge ? <Text style={{ color: colors.brassText, fontWeight: '700', fontSize: 13 }}>{badge}</Text> : null}
            <Text style={{ fontFamily: fonts.displayBold, fontSize: 32, color: colors.text, letterSpacing: -0.9 }}>{title}</Text>
            {subtitle ? <Text style={{ color: colors.muted, lineHeight: 21 }}>{subtitle}</Text> : null}
            {children}
          </View>
          {footer ? <View style={{ alignItems: 'center', gap: 8 }}>{footer}</View> : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function LinkText({ children, onPress }: { children: React.ReactNode; onPress: () => void }) {
  return <Text onPress={onPress} style={{ color: colors.brass, fontWeight: '700' }}>{children}</Text>;
}
