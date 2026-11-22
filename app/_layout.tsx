import { IBMPlexMono_400Regular, IBMPlexMono_500Medium } from '@expo-google-fonts/ibm-plex-mono';
import { InstrumentSerif_400Regular, InstrumentSerif_400Regular_Italic } from '@expo-google-fonts/instrument-serif';
import { Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold, Manrope_800ExtraBold } from '@expo-google-fonts/manrope';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { Animated, Image, Platform, Text, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from '../lib/auth';
import { StoreProvider } from '../lib/store';
import { colors, fonts } from '../lib/theme';
import { ThemeProvider, useTheme } from '../lib/theme-provider';

function NavigationShell() {
  const { isDark } = useTheme();
  const [showBrandIntro, setShowBrandIntro] = useState(true);
  const opacity = useRef(new Animated.Value(1)).current;
  const scale = useRef(new Animated.Value(0.88)).current;
  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scale, { toValue: 1, speed: 13, bounciness: 5, useNativeDriver: true }),
        Animated.delay(900),
      ]),
      Animated.timing(opacity, { toValue: 0, duration: 380, useNativeDriver: true }),
    ]).start(() => setShowBrandIntro(false));
  }, [opacity, scale]);
  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.paper },
          headerTintColor: colors.text,
          headerTitleStyle: { fontFamily: fonts.display },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.paper },
          animation: Platform.OS === 'web' ? 'fade' : 'slide_from_right',
          gestureEnabled: true,
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="signup" options={{ headerShown: false }} />
        <Stack.Screen name="forgot-password" options={{ headerShown: false }} />
        <Stack.Screen name="reset-password" options={{ headerShown: false }} />
        <Stack.Screen name="admin-login" options={{ headerShown: false }} />
        <Stack.Screen name="admin-signup" options={{ headerShown: false }} />
        <Stack.Screen name="admin" options={{ headerShown: false }} />
        <Stack.Screen name="event/[id]" options={{ title: 'Opportunity' }} />
        <Stack.Screen name="project/[id]" options={{ title: 'Project' }} />
        <Stack.Screen name="person/[id]" options={{ title: 'Profile' }} />
        <Stack.Screen name="edit-profile" options={{ title: 'Edit profile' }} />
        <Stack.Screen name="new-listing" options={{ title: 'Post an opportunity' }} />
        <Stack.Screen name="new-project" options={{ title: 'Add a project' }} />
        <Stack.Screen name="network" options={{ title: "Network" }} />
        <Stack.Screen name="messages" options={{ title: "Messages" }} />
        <Stack.Screen name="community" options={{ title: "Community" }} />
        <Stack.Screen name="ai" options={{ title: "Meemos AI" }} />
        <Stack.Screen name="activity" options={{ title: "Activity" }} />
        <Stack.Screen name="saved" options={{ title: "Saved" }} />
        <Stack.Screen name="applications" options={{ title: "Applications" }} />
        <Stack.Screen name="portfolio" options={{ title: "Portfolio" }} />
        <Stack.Screen name="organization" options={{ title: "Organisation" }} />
        <Stack.Screen name="settings" options={{ title: "Settings" }} />
      </Stack>
      {showBrandIntro && (
        <Animated.View pointerEvents="none" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 999, alignItems: 'center', justifyContent: 'center', backgroundColor: isDark ? '#171416' : '#F5F0E8', opacity }}>
          <Animated.View style={{ alignItems: 'center', transform: [{ scale }] }}>
            <View style={{ width: 176, height: 176, borderRadius: 32, backgroundColor: isDark ? '#F5F0E8' : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
              <Image source={require('../assets/meemos-mark.png')} resizeMode="contain" style={{ width: 150, height: 150 }} />
            </View>
            <View style={{ alignItems: 'center', marginTop: 12 }}>
              <View><Text style={{ fontSize: 38, fontWeight: '900', letterSpacing: 3, color: isDark ? '#F5F0E8' : '#762B3A' }}>MEEMOS</Text></View>
              <Text style={{ fontSize: 13, letterSpacing: 2, marginTop: 5, color: isDark ? '#D9A0A7' : '#762B3A' }}>ON STAGE. ON SCREEN.</Text>
            </View>
          </Animated.View>
        </Animated.View>
      )}
    </>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold, Manrope_800ExtraBold,
    InstrumentSerif_400Regular, InstrumentSerif_400Regular_Italic,
    IBMPlexMono_400Regular, IBMPlexMono_500Medium,
  });
  if (!loaded && !error) return null;
  return (
    <ThemeProvider>
      <AuthProvider>
        <StoreProvider>
          <NavigationShell />
        </StoreProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
