import React, { useState } from 'react';
import { View } from 'react-native';
import { Field } from './Field';
import { Button, Card, Chip, ChipRow, Muted, Notice } from './ui';
import { aiExtract } from '../lib/ai';
import { useStore } from '../lib/store';
import { Text } from './Text';
import { typeLabel } from '../lib/format';
import { colors } from '../lib/theme';
import { EventType, NewListing } from '../lib/types';

const TYPES: EventType[] = ['audition', 'festival', 'competition', 'workshop', 'job'];
const isDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(new Date(s + 'T12:00:00').getTime());
const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean);

export function ListingForm({ submitLabel, defaultOrganizer = '', onSubmit, onCancel }: {
  submitLabel: string; defaultOrganizer?: string; onSubmit: (v: NewListing) => Promise<string | null>; onCancel?: () => void;
}) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<EventType>('audition');
  const [organizer, setOrganizer] = useState(defaultOrganizer);
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('India');
  const [sourceUrl, setSourceUrl] = useState('');
  const [mode, setMode] = useState<'In person' | 'Online'>('In person');
  const [fee, setFee] = useState('0');
  const [startDate, setStartDate] = useState('');
  const [deadline, setDeadline] = useState('');
  const [eligibility, setEligibility] = useState('');
  const [documents, setDocuments] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const { aiEnabled } = useStore();
  const [paste, setPaste] = useState('');
  const [reading, setReading] = useState(false);
  const [aiAssisted, setAiAssisted] = useState(false);
  const [aiNote, setAiNote] = useState('');

  const readAnnouncement = async () => {
    setError(''); setAiNote('');
    if (paste.trim().length < 40) return setError('Paste the full announcement text first.');
    setReading(true);
    try {
      const r = await aiExtract(paste);
      if (r.title) setTitle(r.title);
      if (r.type) setType(r.type);
      if (r.organizer) setOrganizer(r.organizer);
      if (r.city) setCity(r.city);
      if (r.mode) setMode(r.mode);
      if (r.fee !== undefined) setFee(String(r.fee));
      if (r.startDate) setStartDate(r.startDate);
      if (r.deadline) setDeadline(r.deadline);
      if (r.eligibility?.length) setEligibility(r.eligibility.join('\n'));
      if (r.documents?.length) setDocuments(r.documents.join('\n'));
      if (!description.trim()) setDescription(paste.trim());
      setAiAssisted(true);
      setAiNote('Filled in from your text. Check every field before submitting, especially dates and fees.');
    } catch (e: any) {
      setError(e?.message ?? 'Could not read the announcement.');
    }
    setReading(false);
  };

  const submit = async () => {
    setError('');
    if (title.trim().length < 5) return setError('Add a clear title (at least 5 characters).');
    if (!organizer.trim()) return setError('Add the organiser or company name.');
    if (mode === 'In person' && !city.trim()) return setError('Add the city, or switch the mode to Online.');
    if (!isDate(deadline)) return setError('Enter the deadline as YYYY-MM-DD, for example 2026-12-20.');
    if (startDate && !isDate(startDate)) return setError('Enter the start date as YYYY-MM-DD, or leave it empty.');
    if (deadline < new Date().toISOString().slice(0, 10)) return setError('The deadline is in the past.');
    if (!/^\d+$/.test(fee.trim())) return setError('Enter the fee as a whole number of rupees. Use 0 for free.');
    if (description.trim().length < 30) return setError('Describe the opportunity in at least a couple of sentences.');
    setBusy(true);
    const e = await onSubmit({
      title: title.trim(), type, organizer: organizer.trim(), city: city.trim() || 'Online', country: country.trim() || 'Worldwide', sourceUrl: sourceUrl.trim(), source: aiAssisted ? 'ai_discovered' : undefined, mode,
      fee: Number(fee), startDate: startDate || deadline, deadline,
      eligibility: lines(eligibility), documents: lines(documents), description: description.trim(),
    });
    setBusy(false);
    if (e) setError(e);
  };

  return (
    <View style={{ gap: 14 }}>
      {aiEnabled ? (
        <Card style={{ gap: 10, backgroundColor: colors.brassSoft, borderColor: colors.brassSoft }}>
          <Text style={{ fontWeight: '700', color: colors.text }}>Have a poster or announcement text?</Text>
          <Muted>Paste it and AI will fill in the title, dates, fee, eligibility and documents for you.</Muted>
          <Field label="" value={paste} onChangeText={setPaste} multiline placeholder="Paste the announcement here" />
          <View style={{ alignItems: 'flex-start' }}>
            <Button small label={reading ? 'Reading…' : 'Fill the form with AI'} icon="sparkles-outline" loading={reading} onPress={readAnnouncement} />
          </View>
          {aiNote ? <Notice tone="ok" text={aiNote} /> : null}
        </Card>
      ) : null}
      {error ? <Notice text={error} /> : null}
      <Field label="Title" value={title} onChangeText={setTitle} placeholder="Open auditions for an ensemble cast" />
      <View style={{ gap: 6 }}>
        <Text style={{ fontWeight: '600', color: colors.text, fontSize: 14 }}>Type</Text>
        <ChipRow>{TYPES.map((t) => <Chip key={t} label={typeLabel[t]} active={type === t} onPress={() => setType(t)} />)}</ChipRow>
      </View>
      <Field label="Organiser" value={organizer} onChangeText={setOrganizer} placeholder="Theatre group, production house or festival" />
      <View style={{ gap: 6 }}>
        <Text style={{ fontWeight: '600', color: colors.text, fontSize: 14 }}>Mode</Text>
        <ChipRow>
          {(['In person', 'Online'] as const).map((m) => <Chip key={m} label={m} active={mode === m} onPress={() => setMode(m)} />)}
        </ChipRow>
      </View>
      <Field label="City / venue" value={city} onChangeText={setCity} placeholder={mode === 'Online' ? 'Optional' : 'London'} />
      <Field label="Country" value={country} onChangeText={setCountry} placeholder="India, United Kingdom, United States…" />
      <Field label="Original opportunity URL (optional)" value={sourceUrl} onChangeText={setSourceUrl} autoCapitalize="none" placeholder="https://organiser-website.com/call" />
      <Field label="Fee in rupees" value={fee} onChangeText={setFee} keyboardType="numeric" hint="Use 0 if it is free." />
      <Field label="Application deadline" value={deadline} onChangeText={setDeadline} autoCapitalize="none" placeholder="YYYY-MM-DD" />
      <Field label="Start date (optional)" value={startDate} onChangeText={setStartDate} autoCapitalize="none" placeholder="YYYY-MM-DD" />
      <Field label="Who can apply (one per line)" value={eligibility} onChangeText={setEligibility} multiline placeholder={'Age 18-40\nHindi fluency'} />
      <Field label="What applicants must submit (one per line)" value={documents} onChangeText={setDocuments} multiline placeholder={'Headshot\n1-minute monologue video'} />
      <Field label="Description" value={description} onChangeText={setDescription} multiline placeholder="What is it, where, when, and how to apply." />
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Button label={submitLabel} onPress={submit} loading={busy} />
        {onCancel ? <Button label="Cancel" kind="ghost" onPress={onCancel} /> : null}
      </View>
    </View>
  );
}
