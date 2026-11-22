import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Field } from '../components/Field';
import { Text } from '../components/Text';
import { Button, Chip, ChipRow, Muted, Notice, Screen } from '../components/ui';
import { useStore } from '../lib/store';
import { colors } from '../lib/theme';

const KINDS = ['Play', 'Street theatre', 'Short film', 'Feature film', 'Dance', 'Other'];

export default function NewProject() {
  const { addProject } = useStore();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [kind, setKind] = useState('Play');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [synopsis, setSynopsis] = useState('');
  const [myRole, setMyRole] = useState('');
  const [others, setOthers] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setError('');
    if (title.trim().length < 2) return setError('Add the project title.');
    if (!/^\d{4}$/.test(year.trim())) return setError('Enter the year as four digits.');
    if (!myRole.trim()) return setError('Add your role in this project.');
    const otherCredits: { name: string; role: string }[] = [];
    for (const line of others.split('\n').map((l) => l.trim()).filter(Boolean)) {
      const [name, ...rest] = line.split('-');
      if (!name.trim() || !rest.join('-').trim()) return setError(`Write each credit as "Name - Role". Check: ${line}`);
      otherCredits.push({ name: name.trim(), role: rest.join('-').trim() });
    }
    setBusy(true);
    const e = await addProject({ title: title.trim(), kind, year: Number(year), synopsis: synopsis.trim(), myRole: myRole.trim(), otherCredits });
    setBusy(false);
    if (e) setError(e); else router.back();
  };

  return (
    <Screen max={640}>
      <Muted>Credit everyone who worked on it, including the crew behind the scenes.</Muted>
      {error ? <Notice text={error} /> : null}
      <Field label="Project title" value={title} onChangeText={setTitle} />
      <View style={{ gap: 6 }}>
        <Text style={{ fontWeight: '600', color: colors.text, fontSize: 14 }}>Type</Text>
        <ChipRow>{KINDS.map((k) => <Chip key={k} label={k} active={kind === k} onPress={() => setKind(k)} />)}</ChipRow>
      </View>
      <Field label="Year" value={year} onChangeText={setYear} keyboardType="numeric" />
      <Field label="Synopsis" value={synopsis} onChangeText={setSynopsis} multiline />
      <Field label="Your role" value={myRole} onChangeText={setMyRole} placeholder="Lead actor" />
      <Field label="Other credits (one per line)" value={others} onChangeText={setOthers} multiline placeholder={'Rohan Deshmukh - Director\nSanjay Rao - Gaffer'} />
      <Button label="Save project" onPress={save} loading={busy} />
    </Screen>
  );
}
