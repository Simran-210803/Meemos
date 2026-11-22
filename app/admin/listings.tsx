import React, { useState } from 'react';
import { View } from 'react-native';
import { ListingForm } from '../../components/ListingForm';
import { Text } from '../../components/Text';
import { Button, Card, Chip, ChipRow, Empty, Eyebrow, H1, Muted, Notice, Screen } from '../../components/ui';
import { formatDate, formatFee, typeLabel } from '../../lib/format';
import { useStore } from '../../lib/store';
import { useRun } from '../../lib/useRun';
import { colors, fonts } from '../../lib/theme';
import { ListingStatus } from '../../lib/types';

const TONE: Record<ListingStatus, 'ok' | 'warn' | 'velvet'> = { live: 'ok', pending: 'warn', removed: 'velvet' };

export default function Listings() {
  const { events, setEventStatus, createEvent } = useStore();
  const { error, run } = useRun();
  const [adding, setAdding] = useState(false);
  const [filter, setFilter] = useState<ListingStatus | 'all'>('all');
  const list = events.filter((e) => filter === 'all' || e.status === filter);

  return (
    <Screen max={1100}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ gap: 6 }}>
          <Eyebrow>Moderation</Eyebrow>
          <H1>Listings</H1>
        </View>
        {!adding ? <Button small label="New listing" icon="add" onPress={() => setAdding(true)} /> : null}
      </View>
      {error ? <Notice text={error} /> : null}
      {adding ? (
        <Card style={{ gap: 10 }}>
          <Text style={{ fontFamily: fonts.display, fontSize: 18, color: colors.text }}>New listing</Text>
          <Muted>Listings you create here are published immediately.</Muted>
          <ListingForm
            submitLabel="Publish listing" defaultOrganizer="Meemos" onCancel={() => setAdding(false)}
            onSubmit={async (v) => { const e = await createEvent(v, true); if (!e) setAdding(false); return e; }}
          />
        </Card>
      ) : null}
      <ChipRow>
        {(['all', 'live', 'pending', 'removed'] as const).map((f) => (
          <Chip key={f} label={f === 'all' ? 'All' : f[0].toUpperCase() + f.slice(1)} active={filter === f} onPress={() => setFilter(f)} />
        ))}
      </ChipRow>
      {list.length === 0 ? <Empty title="No listings here" hint="Create one, or wait for organisers to submit." /> : null}
      {list.map((e) => (
        <Card key={e.id}>
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <Chip label={e.status[0].toUpperCase() + e.status.slice(1)} tone={TONE[e.status]} />
            <Muted>{typeLabel[e.type]} · {e.city} · {formatFee(e.fee)} · closes {formatDate(e.deadline)}</Muted>
          </View>
          <Text style={{ fontFamily: fonts.display, fontSize: 17, color: colors.text }}>{e.title}</Text>
          <Muted>by {e.organizer}</Muted>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
            {e.status !== 'live' ? <Button small label={e.status === 'pending' ? 'Approve' : 'Restore'} onPress={() => run(setEventStatus(e.id, 'live'))} /> : null}
            {e.status !== 'removed' ? <Button small kind="danger" label={e.status === 'pending' ? 'Reject' : 'Remove'} onPress={() => run(setEventStatus(e.id, 'removed'))} /> : null}
          </View>
        </Card>
      ))}
    </Screen>
  );
}
