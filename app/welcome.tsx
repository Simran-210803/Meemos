import { Feather } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { ImageBackground, Platform, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '../components/Text';
import { colors, fonts, radius } from '../lib/theme';

const CARD_MAX_WIDTH = 600;
const STAGE = '10,6,5'; // rgb of the stage black used for the photo fades

/** Vertical fade built from stacked bands (no gradient dependency needed). */
function Fade({ direction, height, max, steps = 18, power = 1.5 }: {
  direction: 'down' | 'up'; height: string; max: number; steps?: number; power?: number;
}) {
  const bands = Array.from({ length: steps }, (_, i) => {
    const t = (i + 1) / steps;
    return Math.min(1, max * Math.pow(t, power));
  });
  const ordered = direction === 'down' ? bands : [...bands].reverse();
  return (
    <View
      pointerEvents="none"
      style={[styles.fade, direction === 'down' ? { bottom: 0 } : { top: 0 }, { height: height as any }]}
    >
      {ordered.map((o, i) => (
        <View key={i} style={{ flex: 1, backgroundColor: `rgba(${STAGE},${o.toFixed(3)})` }} />
      ))}
    </View>
  );
}

export default function Welcome() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const wide = width >= 700; // desktop / tablet: floating rounded card
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <View style={[styles.page, wide && styles.pageWide]}>
      <Stack.Screen options={{ title: 'Meemos — On stage. On screen.', headerShown: false }} />
      <StatusBar style={wide ? 'dark' : 'light'} />

      <View style={[styles.card, wide && styles.cardWide]}>
        <ImageBackground
          source={require('../assets/meemos-stage-bg.jpg')}
          resizeMode="cover"
          style={styles.photo}
          imageStyle={Platform.OS === 'web' ? ({ objectPosition: 'left top' } as any) : undefined}
        >
          <Fade direction="up" height="24%" max={0.55} power={1.2} />
          <Fade direction="down" height="60%" max={0.8} power={1.7} />

          <SafeAreaView style={styles.safe}>
            <View style={styles.inner}>
              <View>
                <Text style={styles.brand}>Meemos</Text>
                <Text style={styles.tagline}>ON STAGE. ON SCREEN.</Text>
              </View>

              <View>
                <Text style={[styles.kicker, kickerFringe]}>ON STAGE. ON SCREEN.</Text>
                <Text style={styles.headline}>Where creative{'\n'}worlds connect.</Text>

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Enter Meemos"
                  onPress={() => router.push('/login')}
                  style={({ pressed }) => [styles.button, pressed && styles.pressed]}
                >
                  <Text style={styles.buttonText}>Enter Meemos</Text>
                  <Feather name="arrow-right" size={22} color="#1F1714" />
                </Pressable>
              </View>
            </View>
          </SafeAreaView>
        </ImageBackground>
      </View>

      {/* Round help button, bottom-right */}
      {helpOpen ? (
        <View style={styles.helpCard}>
          <Text style={styles.helpTitle}>New to Meemos?</Text>
          <Text style={styles.helpBody}>Performers, filmmakers and creative minds find their next story here.</Text>
          <Pressable onPress={() => { setHelpOpen(false); router.push('/signup'); }} style={styles.helpLink}>
            <Text style={styles.helpLinkText}>Create an account</Text>
          </Pressable>
        </View>
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Help"
        onPress={() => setHelpOpen((v) => !v)}
        style={({ pressed }) => [styles.helpButton, pressed && { opacity: 0.8 }]}
      >
        <Text style={styles.helpGlyph}>?</Text>
      </Pressable>
    </View>
  );
}

// Subtle red/cyan fringe on the kicker (web only; ignored elsewhere).
const kickerFringe: any = Platform.OS === 'web'
  ? { textShadow: '-0.7px 0 rgba(255,96,72,0.85), 0.7px 0 rgba(90,205,255,0.85)' }
  : {};

const styles = StyleSheet.create({
  page: { flex: 1, minHeight: '100%', backgroundColor: colors.ink },
  pageWide: { backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center', paddingVertical: 1 },

  card: { flex: 1, width: '100%', backgroundColor: colors.ink, overflow: 'hidden' },
  cardWide: {
    maxWidth: CARD_MAX_WIDTH,
    borderRadius: radius.xl,
    ...(Platform.OS === 'web'
      ? ({ boxShadow: '0 24px 60px rgba(42,26,16,0.18)' } as any)
      : { shadowColor: colors.shadow, shadowOpacity: 0.18, shadowRadius: 30, shadowOffset: { width: 0, height: 18 }, elevation: 10 }),
  },
  photo: { flex: 1 },
  fade: { position: 'absolute', left: 0, right: 0 },

  safe: { flex: 1 },
  inner: { flex: 1, justifyContent: 'space-between', paddingHorizontal: 30, paddingTop: 22, paddingBottom: 41 },

  brand: { color: colors.onInk, fontFamily: fonts.bold, fontSize: 30, lineHeight: 36, letterSpacing: -2 },
  tagline: { color: colors.onInk, fontFamily: fonts.mono, fontSize: 9, letterSpacing: 0, marginTop: 20 },

  kicker: { color: colors.onInk, fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1.5 },
  headline: {
    color: colors.onInk, fontFamily: fonts.display, fontSize: 56, lineHeight: 57, letterSpacing: -2,
    marginTop: 14, marginBottom: 32,
  },

  button: {
    height: 70, borderRadius: 16, backgroundColor: colors.card,
    paddingLeft: 25, paddingRight: 28, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.99 }] },
  buttonText: { color: '#1F1714', fontFamily: fonts.medium, fontSize: 17 },

  helpButton: {
    position: 'absolute', right: 18, bottom: 18, width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.help, alignItems: 'center', justifyContent: 'center',
  },
  helpGlyph: { color: '#fff', fontFamily: fonts.medium, fontSize: 20, lineHeight: 24 },
  helpCard: {
    position: 'absolute', right: 18, bottom: 66, width: 250, padding: 16, gap: 6, borderRadius: 16,
    backgroundColor: colors.card,
    ...(Platform.OS === 'web' ? ({ boxShadow: '0 10px 30px rgba(42,26,16,0.25)' } as any) : { elevation: 8 }),
  },
  helpTitle: { color: colors.text, fontFamily: fonts.bold, fontSize: 15 },
  helpBody: { color: colors.muted, fontFamily: fonts.body, fontSize: 13, lineHeight: 19 },
  helpLink: { alignSelf: 'flex-start', paddingVertical: 4 },
  helpLinkText: { color: colors.brass, fontFamily: fonts.bold, fontSize: 13 },
});
