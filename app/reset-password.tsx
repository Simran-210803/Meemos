import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { AuthShell, LinkText } from '../components/AuthShell';
import { Field } from '../components/Field';
import { Text } from '../components/Text';
import { Button, Notice } from '../components/ui';
import { useAuth } from '../lib/auth';

export default function ResetPassword() {
  const { token } = useLocalSearchParams<{ token?: string }>();
  const { completeReset } = useAuth();
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setError('');
    if (password.length < 8) return setError('Use a password with at least 8 characters.');
    setBusy(true);
    const e = await completeReset(String(token), password);
    setBusy(false);
    if (e) setError(e); else setDone(true);
  };

  const back = <Text style={{ color: 'rgba(245,240,232,0.78)' }}><LinkText onPress={() => router.replace('/login')}>Go to sign in</LinkText></Text>;

  if (!token) {
    return (
      <AuthShell title="Link incomplete" subtitle="This reset link is missing its code. Request a new one." footer={back}>
        <Button label="Request a new link" onPress={() => router.replace('/forgot-password')} />
      </AuthShell>
    );
  }
  if (done) {
    return (
      <AuthShell title="Password updated" subtitle="You can now sign in with your new password." footer={back}>
        <Notice tone="ok" text="Your password has been changed." />
      </AuthShell>
    );
  }
  return (
    <AuthShell title="Choose a new password" subtitle="Pick a password you have not used elsewhere." footer={back}>
      {error ? <Notice text={error} /> : null}
      <Field label="New password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="new-password" placeholder="At least 8 characters" onSubmitEditing={submit} />
      <Button label="Save password" onPress={submit} loading={busy} />
    </AuthShell>
  );
}
