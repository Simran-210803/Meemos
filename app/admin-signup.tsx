import { Redirect, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { AuthShell, LinkText } from '../components/AuthShell';
import { Field } from '../components/Field';
import { Text } from '../components/Text';
import { Button, Loading, Notice } from '../components/ui';
import { useAuth } from '../lib/auth';

export default function AdminSignUp() {
  const { loading, profile, signUpAdmin } = useAuth();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (loading) return <Loading />;
  if (profile) return <Redirect href={profile.role === 'admin' ? '/admin' : '/'} />;

  const submit = async () => {
    setError('');
    if (name.trim().length < 2) return setError('Enter your full name.');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Enter a valid email address.');
    if (password.length < 8) return setError('Use a password with at least 8 characters.');
    if (!code.trim()) return setError('Enter the invite code.');
    setBusy(true);
    const e = await signUpAdmin(name, email, password, code.trim());
    setBusy(false);
    if (e) setError(e);
  };

  return (
    <AuthShell
      badge="Admin portal"
      title="Create an admin account"
      subtitle="You need the invite code from your team lead."
      footer={<Text style={{ color: 'rgba(245,240,232,0.78)' }}>Already have an account? <LinkText onPress={() => router.replace('/admin-login')}>Admin sign in</LinkText></Text>}
    >
      {error ? <Notice text={error} /> : null}
      <Field label="Full name" value={name} onChangeText={setName} autoComplete="name" />
      <Field label="Work email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email" />
      <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="new-password" placeholder="At least 8 characters" />
      <Field label="Invite code" value={code} onChangeText={setCode} autoCapitalize="none" secureTextEntry onSubmitEditing={submit} />
      <Button label="Create admin account" onPress={submit} loading={busy} />
    </AuthShell>
  );
}
