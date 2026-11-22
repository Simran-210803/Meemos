import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { AuthShell, LinkText } from '../components/AuthShell';
import { Field } from '../components/Field';
import { Text } from '../components/Text';
import { Button, Notice } from '../components/ui';
import { useAuth } from '../lib/auth';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Enter a valid email address.');
    setBusy(true);
    const e = await resetPassword(email);
    setBusy(false);
    if (e) setError(e); else setSent(true);
  };

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter your account email and we will send you a link to choose a new password."
      footer={<Text style={{ color: 'rgba(245,240,232,0.78)' }}><LinkText onPress={() => router.replace('/login')}>Back to sign in</LinkText></Text>}
    >
      {error ? <Notice text={error} /> : null}
      {sent ? <Notice tone="ok" text="If an account exists for that email, a reset link is on its way. It works for one hour." /> : null}
      <Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="you@example.com" />
      <Button label="Send reset link" onPress={submit} loading={busy} />
    </AuthShell>
  );
}
