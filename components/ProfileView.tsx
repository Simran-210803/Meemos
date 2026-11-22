import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Field } from './Field';
import { Text } from './Text';
import { Avatar, Button, Card, Chip, ChipRow, H1, H2, Muted, Notice, Screen } from './ui';
import { useStore } from '../lib/store';
import { colors, fonts } from '../lib/theme';
import { Person } from '../lib/types';

function ReportBox({ personId }: { personId: string }) {
  const { submitReport } = useStore();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  if (msg?.ok) return <Notice tone="ok" text={msg.text} />;
  if (!open) return <View style={{ alignItems: 'flex-start' }}><Button small kind="ghost" icon="flag-outline" label="Report this profile" onPress={() => setOpen(true)} /></View>;
  return (
    <Card>
      {msg ? <Notice text={msg.text} /> : null}
      <Field label="What is wrong with this profile?" value={reason} onChangeText={setReason} multiline />
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Button small label="Send report" loading={busy} onPress={async () => {
          if (reason.trim().length < 10) return setMsg({ ok: false, text: 'Describe the problem in a sentence or two.' });
          setBusy(true);
          const e = await submitReport('person', personId, reason.trim());
          setBusy(false);
          setMsg(e ? { ok: false, text: e } : { ok: true, text: 'Thanks. Our team will review this report.' });
        }} />
        <Button small kind="ghost" label="Cancel" onPress={() => setOpen(false)} />
      </View>
    </Card>
  );
}

export function ProfileView({ person, isMe, footer }: { person: Person; isMe?: boolean; footer?: React.ReactNode }) {
  const { projects } = useStore();
  const router = useRouter();
  const projs = projects.filter((p) => p.credits.some((c) => c.personId === person.id));

  return (
    <Screen max={760}>
      <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
        <Avatar name={person.name} size={72} />
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View style={{ flexShrink: 1 }}><H1>{person.name}</H1></View>
            {person.verified ? <Ionicons name="checkmark-circle" size={22} color={colors.ok} /> : null}
          </View>
          <Muted>{[person.roles.join(', '), person.city].filter(Boolean).join(' · ') || 'Profile not filled in yet'}</Muted>
        </View>
      </View>

      {person.bio ? <Text style={{ color: colors.text, fontSize: 16, lineHeight: 24 }}>{person.bio}</Text> : null}

      {isMe ? (
        <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
          <Button label="Edit profile" kind="ghost" icon="create-outline" onPress={() => router.push('/edit-profile')} />
          <Button label="Add a project" kind="ghost" icon="film-outline" onPress={() => router.push('/new-project')} />
        </View>
      ) : <ReportBox personId={person.id} />}

      {person.skills.length ? (
        <>
          <H2>Skills</H2>
          <ChipRow>{person.skills.map((s) => <Chip key={s} label={s} />)}</ChipRow>
        </>
      ) : isMe ? <Muted>Add your skills so people can find you. Use Edit profile.</Muted> : null}

      <H2>Projects and credits</H2>
      {projs.length === 0 ? <Muted>{isMe ? 'Add your first project to start building your credits.' : 'No projects listed yet.'}</Muted> : projs.map((p) => {
        const role = p.credits.find((c) => c.personId === person.id)?.role;
        return (
          <Link key={p.id} href={`/project/${p.id}`} asChild>
            <Pressable>
              <Card>
                <Text style={{ fontFamily: fonts.display, fontSize: 18, color: colors.text }}>{p.title}</Text>
                <Muted>{[p.kind, p.year || '', role].filter(Boolean).join(' · ')}</Muted>
              </Card>
            </Pressable>
          </Link>
        );
      })}
      {footer}
    </Screen>
  );
}
