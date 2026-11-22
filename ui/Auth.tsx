import { StatusBar } from 'expo-status-bar';
import React, { useRef, useState } from 'react';
import { ImageBackground, Pressable, ScrollView, TextInput, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { photos } from './data';
import { Em, Eyebrow, Field, H, Icon, Logo, PrimaryBtn, Scrim, TextBtn, TopBar, Txt, B } from './kit';
import { F, tx, useTheme } from './theme';

type Mode = 'splash' | 'welcome' | 'signin' | 'create' | 'verify' | 'forgot';

export function Auth({ onStart, onDemo }: { onStart: () => void; onDemo: () => void }) {
  const t = useTheme();
  const ins = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [mode, setMode] = useState<Mode>('splash');
  const [email, setEmail] = useState('amelie@studio.com');
  const [digits, setDigits] = useState(['4', '1', '7', '8', '', '']);
  const refs = useRef<(TextInput | null)[]>([]);

  /* ---------- splash (the "Where creative worlds connect." screen) ---------- */
  if (mode === 'splash')
    return (
      <ImageBackground source={{ uri: photos.hero }} resizeMode="cover" style={{ flex: 1, backgroundColor: '#2c2025' }}>
        <StatusBar style="light" />
        <Scrim from={0.12} to={0.8} />
        <View style={{ flex: 1, paddingTop: 28 + ins.top, paddingHorizontal: 24, paddingBottom: 32 + ins.bottom, justifyContent: 'space-between' }}>
          <Logo light />
          <View style={{ gap: 18 }}>
            <Eyebrow style={{ color: '#fcfaf7' }}>ON STAGE. ON SCREEN.</Eyebrow>
            <H size={48} lh={0.9} family={F.serif} style={{ color: '#fff', marginBottom: 12 }}>{'Where creative\nworlds connect.'}</H>
            <PrimaryBtn label="Enter Meemos" light onPress={() => setMode('welcome')} />
          </View>
        </View>
      </ImageBackground>
    );

  /* ---------- verify ---------- */
  if (mode === 'verify')
    return (
      <View style={{ flex: 1, backgroundColor: t.ivory }}>
        <StatusBar style={t.isDark ? 'light' : 'dark'} />
        <TopBar onBack={() => setMode('create')} />
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingTop: 58, paddingHorizontal: 25, paddingBottom: 30 + ins.bottom }}>
          <View style={{ width: 54, height: 54, borderWidth: 1, borderColor: t.line, alignItems: 'center', justifyContent: 'center', marginBottom: 48 }}>
            <Txt style={tx(F.serif, 25)}>@</Txt>
          </View>
          <Eyebrow>CHECK YOUR INBOX</Eyebrow>
          <H size={46} lh={0.9} style={{ marginTop: 15, marginBottom: 20 }}>{'Verify your\n'}<Em>creative identity.</Em></H>
          <Txt style={{ ...tx(F.sans, 12, 1.6), color: t.mute, marginBottom: 30 }}>
            We sent a six-digit code to <B>{email}</B>. It expires in ten minutes.
          </Txt>
          <View style={{ flexDirection: 'row', gap: 7, marginBottom: 30 }}>
            {digits.map((d, i) => (
              <TextInput
                key={i} ref={(r) => { refs.current[i] = r; }} value={d} maxLength={1} keyboardType="number-pad"
                accessibilityLabel={`Digit ${i + 1}`}
                onChangeText={(v) => {
                  const next = [...digits]; next[i] = v.slice(-1); setDigits(next);
                  if (v && i < 5) refs.current[i + 1]?.focus();
                }}
                style={{ flex: 1, minWidth: 0, height: 54, borderWidth: 1, borderColor: t.line, textAlign: 'center', color: t.charcoal, ...tx(F.monoM, 18) }}
              />
            ))}
          </View>
          <PrimaryBtn label="Verify & continue" onPress={onStart} />
          <TextBtn label="Resend code in 00:42" style={{ alignSelf: 'center', marginVertical: 22 }} />
        </ScrollView>
      </View>
    );

  /* ---------- forgot ---------- */
  if (mode === 'forgot')
    return (
      <View style={{ flex: 1, backgroundColor: t.ivory }}>
        <StatusBar style={t.isDark ? 'light' : 'dark'} />
        <TopBar onBack={() => setMode('signin')} />
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingTop: 58, paddingHorizontal: 25, paddingBottom: 30 + ins.bottom }}>
          <Eyebrow>ACCOUNT RECOVERY</Eyebrow>
          <H size={46} lh={0.9} style={{ marginTop: 15, marginBottom: 20 }}>{'Find your way\n'}<Em>back in.</Em></H>
          <Txt style={{ ...tx(F.sans, 12, 1.6), color: t.mute, marginBottom: 30 }}>Enter your account email and we’ll send a secure reset link.</Txt>
          <View style={{ gap: 15, marginBottom: 20 }}>
            <Field label="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          </View>
          <PrimaryBtn label="Send reset link" onPress={() => setMode('signin')} />
        </ScrollView>
      </View>
    );

  /* ---------- sign in / create / welcome ---------- */
  const isSignIn = mode === 'signin';
  const isCreate = mode === 'create';
  return (
    <ScrollView style={{ flex: 1, backgroundColor: t.ivory }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}
      contentContainerStyle={{ flexGrow: 1, paddingBottom: ins.bottom }}>
      <StatusBar style="light" />
      <ImageBackground source={{ uri: photos.hero }} resizeMode="cover" style={{ height: Math.max(300, height * 0.43), backgroundColor: '#2c2025' }}>
        <Scrim start={0.25} from={0} to={0.86} />
        <View style={{ flex: 1, paddingTop: 25 + ins.top, paddingHorizontal: 24, paddingBottom: 25, justifyContent: 'space-between' }}>
          <Logo light />
          <View>
            <Txt style={{ ...tx(F.serif, 27, 1), color: '#fcfaf7', marginBottom: 12 }}>{'“Every creative life\ndeserves a stage.”'}</Txt>
            <Txt style={{ ...tx(F.mono, 8, undefined, 0.12), color: '#fcfaf7' }}>THE Meemos MANIFESTO / 01</Txt>
          </View>
        </View>
      </ImageBackground>

      <View style={{ paddingTop: 30, paddingHorizontal: 26, paddingBottom: 34 }}>
        <Eyebrow>THE CREATIVE ECOSYSTEM</Eyebrow>
        <H size={43} lh={0.94} family={F.serif} style={{ marginTop: 15, marginBottom: 12, maxWidth: 360 }}>
          {isSignIn ? 'Welcome back.' : isCreate ? 'Begin with the essentials.' : 'Your work belongs in the world.'}
        </H>
        <Txt style={{ ...tx(F.sans, 13, 1.65), color: t.sec, marginBottom: 22 }}>
          {isSignIn
            ? 'Continue building what only you can make.'
            : isCreate
              ? 'Create one account for every role your practice holds.'
              : 'Meet the people, projects and possibilities moving culture forward.'}
        </Txt>

        {(isSignIn || isCreate) && (
          <View style={{ gap: 15, marginBottom: 20 }}>
            {isCreate && <Field label="Full name" placeholder="Your professional name" />}
            <Field label="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
            <Field label="Password" placeholder="••••••••" secureTextEntry />
            {isSignIn && (
              <Pressable onPress={() => setMode('forgot')} style={{ alignSelf: 'flex-end' }} hitSlop={8}>
                <Txt style={{ ...tx(F.sans, 9), textDecorationLine: 'underline' }}>Forgot password?</Txt>
              </Pressable>
            )}
          </View>
        )}

        <PrimaryBtn
          label={isSignIn ? 'Sign in' : isCreate ? 'Create account' : 'Create your profile'}
          onPress={isSignIn ? onDemo : isCreate ? () => setMode('verify') : () => setMode('create')}
        />
        <TextBtn
          label={isSignIn ? 'New to Meemos? Create an account' : 'Already a member? Sign in'}
          onPress={() => setMode(isSignIn ? 'create' : 'signin')}
          style={{ alignSelf: 'center', marginTop: 18 }}
        />
        <TextBtn label="Explore the prototype as Amélie" onPress={onDemo}
          style={{ alignSelf: 'center', marginTop: 17, opacity: 0.62 }} textStyle={tx(F.mono, 9)} />
      </View>
    </ScrollView>
  );
}
