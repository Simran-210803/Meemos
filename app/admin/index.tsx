import { useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { Text } from '../../components/Text';
import { Button, Card, Chip, Empty, Eyebrow, H1, Muted, Notice, Screen, SectionHead } from '../../components/ui';
import { typeLabel } from '../../lib/format';
import { useStore } from '../../lib/store';
import { useRun } from '../../lib/useRun';
import { colors, fonts } from '../../lib/theme';

function Stat({ value, label, tone }: { value: number; label: string; tone?: string }) {
  return (
    <Card style={{ flexGrow: 1, flexBasis: 150, gap: 8 }}>
      <Text style={{ fontFamily: fonts.displayBold, fontSize: 40, color: tone ?? colors.text, lineHeight: 42, letterSpacing: -1 }}>{value}</Text>
      <Eyebrow style={{ fontSize: 11 }}>{label}</Eyebrow>
    </Card>
  );
}

export default function Overview() {
  const { events, people, reports, setEventStatus, error: loadError } = useStore();
  const router = useRouter();
  const { error, run } = useRun();
  const pending = events.filter((e) => e.status === 'pending');
  const openReports = reports.filter((r) => r.status === 'open');

  return (
    <Screen max={1100}>
      <View style={{ gap: 6 }}>
        <Eyebrow>Admin portal</Eyebrow>
        <H1>Overview</H1>
      </View>
      {loadError ? <Notice text={`Could not load data: ${loadError}`} /> : null}
      {error ? <Notice text={error} /> : null}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        <Stat value={events.filter((e) => e.status === 'live').length} label="Live listings" />
        <Stat value={pending.length} label="Waiting for review" tone={pending.length ? colors.warn : undefined} />
        <Stat value={people.length} label="Members" />
        <Stat value={openReports.length} label="Open reports" tone={openReports.length ? colors.velvet : undefined} />
      </View>

      <SectionHead eyebrow="Needs attention" title="Waiting for review" />
      {pending.length === 0 ? <Empty title="All caught up" hint="New listings from organisers will appear here." /> : pending.map((e) => (
        <Card key={e.id}>
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            <Chip label={typeLabel[e.type]} tone="velvet" />
            <Muted>{e.organizer} · {e.city}</Muted>
          </View>
          <Text style={{ fontFamily: fonts.display, fontSize: 17, color: colors.text }}>{e.title}</Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
            <Button small label="Approve" icon="checkmark" onPress={() => run(setEventStatus(e.id, 'live'))} />
            <Button small kind="danger" label="Reject" onPress={() => run(setEventStatus(e.id, 'removed'))} />
          </View>
        </Card>
      ))}

      {openReports.length ? (
        <>
          <SectionHead eyebrow="Safety" title="Open reports" />
          <Card>
            <Text style={{ color: colors.text }}>{openReports.length} report{openReports.length > 1 ? 's' : ''} need a decision.</Text>
            <View style={{ alignItems: 'flex-start', marginTop: 6 }}>
              <Button small kind="ghost" label="Review reports" onPress={() => router.push('/admin/reports' as any)} />
            </View>
          </Card>
        </>
      ) : null}
    </Screen>
  );
}
