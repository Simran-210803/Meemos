import { Redirect, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { AuthShell, LinkText } from '../components/AuthShell';
import { Field } from '../components/Field';
import { Text } from '../components/Text';
import { Button, Loading, Notice } from '../components/ui';
import { useAuth } from '../lib/auth';

export default function AdminLogin() {
  const { loading, profile, signInAdmin } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (loading) return <Loading />;
  if (profile?.role === 'admin') return <Redirect href="/admin" />;

  const submit = async () => {
    setError('');
    if (!email.trim() || !password) return setError('Enter your email and password.');
    setBusy(true);
    const e = await signInAdmin(email, password);
    setBusy(false);
    if (e) setError(e);
  };

  return (
    <AuthShell
      badge="Admin portal"
      title="Admin sign in"
      subtitle="For Meemos team members only."
      footer={
        <>
          <Text style={{ color: 'rgba(245,240,232,0.78)' }}>Have an invite code? <LinkText onPress={() => router.push('/admin-signup')}>Create an admin account</LinkText></Text>
          <Text style={{ color: 'rgba(245,240,232,0.55)', fontSize: 13 }}>Not an admin? <LinkText onPress={() => router.replace('/login')}>Go to artist sign in</LinkText></Text>
        </>
      }
    >
      {error ? <Notice text={error} /> : null}
      <Field label="Work email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email" />
      <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="password" onSubmitEditing={submit} />
      <Button label="Sign in to admin" onPress={submit} loading={busy} />
    </AuthShell>
  );
}
