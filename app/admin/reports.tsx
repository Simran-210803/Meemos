import React from 'react';
import { View } from 'react-native';
import { Text } from '../../components/Text';
import { Button, Card, Chip, Empty, Eyebrow, H1, H2, Muted, Notice, Screen } from '../../components/ui';
import { useStore } from '../../lib/store';
import { useRun } from '../../lib/useRun';
import { colors, fonts } from '../../lib/theme';

export default function Reports() {
  const { reports, events, people, resolveReport, setEventStatus, patchPerson } = useStore();
  const { error, run } = useRun();
  const open = reports.filter((r) => r.status === 'open');
  const done = reports.filter((r) => r.status === 'resolved');

  return (
    <Screen max={1100}>
      <View style={{ gap: 6 }}>
        <Eyebrow>Safety</Eyebrow>
        <H1>Reports</H1>
      </View>
      {error ? <Notice text={error} /> : null}
      {open.length === 0 ? <Empty title="No open reports" hint="Reports from members will show up here." /> : null}
      {open.map((r) => {
        const ev = r.targetType === 'event' ? events.find((e) => e.id === r.targetId) : undefined;
        const pe = r.targetType === 'person' ? people.find((p) => p.id === r.targetId) : undefined;
        const by = people.find((p) => p.id === r.reporterId)?.name ?? 'A member';
        return (
          <Card key={r.id}>
            <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
              <Chip label={r.targetType === 'event' ? 'Listing' : 'Member'} tone="warn" />
              <Muted>Reported by {by}</Muted>
            </View>
            <Text style={{ fontFamily: fonts.display, fontSize: 17, color: colors.text }}>{ev?.title ?? pe?.name ?? 'Item no longer exists'}</Text>
            <Text style={{ color: colors.text, lineHeight: 22 }}>{r.reason}</Text>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 6, flexWrap: 'wrap' }}>
              <Button small kind="ghost" label="Dismiss report" onPress={() => run(resolveReport(r.id))} />
              {ev ? <Button small kind="danger" label="Remove listing" onPress={() => run(setEventStatus(ev.id, 'removed').then((e) => e ?? resolveReport(r.id)))} /> : null}
              {pe ? <Button small kind="danger" label="Suspend member" onPress={() => run(patchPerson(pe.id, { suspended: true }).then((e) => e ?? resolveReport(r.id)))} /> : null}
            </View>
          </Card>
        );
      })}
      {done.length ? <><H2>Resolved ({done.length})</H2>{done.map((r) => <Card key={r.id}><Muted>{r.reason}</Muted></Card>)}</> : null}
    </Screen>
  );
}
