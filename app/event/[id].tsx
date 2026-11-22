import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Linking, View } from 'react-native';
import { Field } from '../../components/Field';
import { Text } from '../../components/Text';
import { Button, Card, Chip, ChipRow, Empty, H2, Muted, Notice, Screen } from '../../components/ui';
import { keyFacts, summarizeEvent } from '../../lib/ai';
import { daysLeft, deadlineLabel, formatDate, typeLabel } from '../../lib/format';
import { useStore } from '../../lib/store';
import { colors, fonts, typeColor } from '../../lib/theme';

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 3, flexGrow: 1, flexBasis: 200 }}>
      <Muted>{label}</Muted>
      {children}
    </View>
  );
}

export default function EventScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { events, applications, savedIds, apply, toggleSave, submitReport } = useStore();
  const event = events.find((e) => e.id === id);

  const [summary, setSummary] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [applying, setApplying] = useState(false);
  const [note, setNote] = useState('');
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [reporting, setReporting] = useState(false);
  const [reason, setReason] = useState('');

  if (!event) return <Screen><Empty title="Listing not found" hint="It may have closed or been removed." /></Screen>;
  const facts = keyFacts(event);
  const text = { color: colors.text, fontSize: 15, lineHeight: 22 } as const;
  const c = typeColor[event.type];
  const applied = applications.find((a) => a.eventId === event.id);
  const saved = savedIds.includes(event.id);
  const closed = daysLeft(event.deadline) < 0;
  const unpublished = event.status !== 'live';

  const send = async () => {
    setSending(true);
    const e = await apply(event.id, note.trim());
    setSending(false);
    if (e) setMsg({ ok: false, text: e });
    else { setApplying(false); setMsg({ ok: true, text: 'Application submitted. The organiser will contact you if shortlisted.' }); }
  };

  return (
    <Screen max={780}>
      {unpublished ? <Notice text={event.status === 'pending' ? 'This listing is waiting for review and is not public yet.' : 'This listing has been removed.'} /> : null}
      {msg ? <Notice tone={msg.ok ? 'ok' : 'warn'} text={msg.text} /> : null}

      <View style={{ backgroundColor: c, borderRadius: 22, padding: 22, gap: 10 }}>
        <Text style={{ color: 'rgba(255,255,255,0.85)', fontWeight: '700', fontSize: 13 }}>{typeLabel[event.type]} · {event.mode} · {event.city}, {event.country}</Text>
        <Text style={{ color: '#fff', fontFamily: fonts.displayBold, fontSize: 28, lineHeight: 34 }}>{event.title}</Text>
        <Text style={{ color: 'rgba(255,255,255,0.85)' }}>by {event.organizer}</Text>
      </View>

      <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
        {applied ? <Chip label="You applied" tone="ok" /> : (
          <Button label={closed ? 'Applications closed' : 'Apply'} icon="paper-plane-outline" disabled={closed || unpublished} onPress={() => setApplying(true)} />
        )}
        <Button
          label={saved ? 'Saved' : 'Save'} kind="ghost" icon={saved ? 'bookmark' : 'bookmark-outline'}
          onPress={async () => { const e = await toggleSave(event.id); if (e) setMsg({ ok: false, text: e }); }}
        />
      </View>

      {applying && !applied ? (
        <Card style={{ gap: 12 }}>
          <Field label="Note to the organiser (optional)" value={note} onChangeText={setNote} multiline placeholder="Why you are a good fit, and links to your work." />
          <Muted>Your Meemos profile is shared with this application.</Muted>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Button label="Submit application" onPress={send} loading={sending} />
            <Button label="Cancel" kind="ghost" onPress={() => setApplying(false)} />
          </View>
        </Card>
      ) : null}

      <Card style={{ backgroundColor: colors.brassSoft, borderColor: colors.brassSoft, gap: 14, padding: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Ionicons name="sparkles" size={16} color={colors.brass} />
          <Text style={{ fontWeight: '700', color: colors.text }}>Key facts</Text>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
          <Fact label="Apply by"><Text style={text}>{facts.deadline} ({deadlineLabel(event.deadline)})</Text></Fact>
          <Fact label="Fee"><Text style={text}>{facts.fee}</Text></Fact>
          <Fact label="Starts"><Text style={text}>{formatDate(event.startDate)}</Text></Fact>
        </View>
        {facts.eligibility.length || facts.documents.length ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14 }}>
            {facts.eligibility.length ? <Fact label="Who can apply">{facts.eligibility.map((x) => <Text key={x} style={text}>• {x}</Text>)}</Fact> : null}
            {facts.documents.length ? <Fact label="What to submit">{facts.documents.map((x) => <Text key={x} style={text}>• {x}</Text>)}</Fact> : null}
          </View>
        ) : null}
      </Card>

      <H2>Summary</H2>
      {summary ? <Text style={text}>{summary}</Text> : (
        <View style={{ alignItems: 'flex-start' }}>
          <Button label={busy ? 'Summarising…' : 'Summarise this listing'} kind="ghost" icon="sparkles-outline" loading={busy}
            onPress={async () => { setBusy(true); setSummary(await summarizeEvent(event)); setBusy(false); }} />
        </View>
      )}

      <H2>Listing information</H2>
      <Muted>{event.source === 'admin' ? 'Published by Meemos administration' : event.source === 'ai_discovered' ? 'AI-assisted discovery · reviewed by an administrator' : 'Submitted by the Meemos community · reviewed before publication'}</Muted>
      {event.sourceUrl ? <View style={{alignItems:'flex-start'}}><Button small kind="ghost" icon="open-outline" label="View original source" onPress={() => Linking.openURL(event.sourceUrl!).catch(() => {})} /></View> : null}
      <H2>Full details</H2>
      <Text selectable style={[text, { fontSize: 16, lineHeight: 25 }]}>{event.description}</Text>
      <ChipRow>{event.tags.map((t) => <Chip key={t} label={t} />)}</ChipRow>

      {reporting ? (
        <Card>
          <Field label="What is wrong with this listing?" value={reason} onChangeText={setReason} multiline placeholder="For example: fake organiser, wrong fee, duplicate." />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Button small label="Send report" onPress={async () => {
              if (reason.trim().length < 10) return setMsg({ ok: false, text: 'Describe the problem in a sentence or two.' });
              const e = await submitReport('event', event.id, reason.trim());
              setMsg(e ? { ok: false, text: e } : { ok: true, text: 'Thanks. Our team will review this report.' });
              if (!e) { setReporting(false); setReason(''); }
            }} />
            <Button small kind="ghost" label="Cancel" onPress={() => setReporting(false)} />
          </View>
        </Card>
      ) : (
        <View style={{ alignItems: 'flex-start' }}><Button small kind="ghost" icon="flag-outline" label="Report this listing" onPress={() => setReporting(true)} /></View>
      )}
    </Screen>
  );
}
