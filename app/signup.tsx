import { Redirect, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { AuthShell, LinkText } from '../components/AuthShell';
import { Field } from '../components/Field';
import { Text } from '../components/Text';
import { Button, Loading, Notice } from '../components/ui';
import { useAuth } from '../lib/auth';

export default function SignUp() {
  const { loading, profile, signUp } = useAuth();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (loading) return <Loading />;
  if (profile) return <Redirect href={profile.role === 'admin' ? '/admin' : '/(tabs)'} />;

  const submit = async () => {
    setError('');
    if (name.trim().length < 2) return setError('Enter your full name.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Enter a valid email address.');
    if (password.length < 8) return setError('Use a password with at least 8 characters.');
    setBusy(true);
    const e = await signUp(name, email, password);
    setBusy(false);
    if (e) setError(e);
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Build your profile, showcase your work and get discovered."
      footer={<Text style={{ color: 'rgba(245,240,232,0.78)' }}>Already have an account? <LinkText onPress={() => router.replace('/login')}>Sign in</LinkText></Text>}
    >
      {error ? <Notice text={error} /> : null}
      <Field label="Full name" value={name} onChangeText={setName} autoComplete="name" placeholder="As you want it shown in credits" />
      <Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email" placeholder="you@example.com" />
      <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="new-password" placeholder="At least 8 characters" onSubmitEditing={submit} />
      <Button label="Create account" onPress={submit} loading={busy} />
    </AuthShell>
  );
}
