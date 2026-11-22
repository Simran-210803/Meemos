import { Redirect, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { View } from 'react-native';
import { AuthShell, LinkText } from '../components/AuthShell';
import { Field } from '../components/Field';
import { Text } from '../components/Text';
import { Button, Loading, Notice } from '../components/ui';
import { useAuth } from '../lib/auth';

export default function Login() {
  const { loading, profile, notice, clearNotice, signIn } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (loading) return <Loading />;
  if (profile) return <Redirect href={profile.role === 'admin' ? '/admin' : '/(tabs)'} />;

  const submit = async () => {
    setError('');
    if (!email.trim() || !password) return setError('Enter your email and password.');
    setBusy(true);
    clearNotice();
    const e = await signIn(email, password);
    setBusy(false);
    if (e) setError(e);
  };

  return (
    <AuthShell
      title="Sign in"
      subtitle="Welcome back. Sign in to find auditions, festivals and collaborators."
      footer={
        <>
          <Text style={{ color: 'rgba(245,240,232,0.78)' }}>New here? <LinkText onPress={() => router.push('/signup')}>Create an account</LinkText></Text>
          <Text style={{ color: 'rgba(245,240,232,0.55)', fontSize: 13 }}>Running a platform team? <LinkText onPress={() => router.push('/admin-login')}>Admin sign in</LinkText></Text>
        </>
      }
    >
      {notice ? <Notice text={notice} /> : null}
      {error ? <Notice text={error} /> : null}
      <Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email" placeholder="you@example.com" />
      <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="password" placeholder="Your password" onSubmitEditing={submit} />
      <View style={{ alignItems: 'flex-end' }}>
        <LinkText onPress={() => router.push('/forgot-password')}>Forgot password?</LinkText>
      </View>
      <Button label="Sign in" onPress={submit} loading={busy} />
    </AuthShell>
  );
}
