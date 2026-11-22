import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Field } from '../../components/Field';
import { Text } from '../../components/Text';
import { Avatar, Button, Card, Chip, ChipRow, Empty, Eyebrow, H1, Muted, Notice, Screen } from '../../components/ui';
import { searchPeople } from '../../lib/search';
import { useStore } from '../../lib/store';
import { useRun } from '../../lib/useRun';
import { colors, fonts } from '../../lib/theme';

type AccountStatus = 'all' | 'pending' | 'verified' | 'suspended';

function accountStatus(person: { verified: boolean; suspended: boolean }): Exclude<AccountStatus, 'all'> {
  if (person.suspended) return 'suspended';
  return person.verified ? 'verified' : 'pending';
}

const statusMeta = {
  pending: { label: 'Pending', tone: 'warn' as const, description: 'Awaiting verification review' },
  verified: { label: 'Verified', tone: 'ok' as const, description: 'Verification approved' },
  suspended: { label: 'Suspended', tone: 'velvet' as const, description: 'Account access restricted' },
};

export default function Members() {
  const { people, me, patchPerson } = useStore();
  const { error, run } = useRun();
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState<AccountStatus>('all');

  const counts = useMemo(() => ({
    all: people.length,
    pending: people.filter((p) => accountStatus(p) === 'pending').length,
    verified: people.filter((p) => accountStatus(p) === 'verified').length,
    suspended: people.filter((p) => accountStatus(p) === 'suspended').length,
  }), [people]);

  const searched = searchPeople(q, people);
  const list = statusFilter === 'all' ? searched : searched.filter((p) => accountStatus(p) === statusFilter);

  return (
    <Screen max={1100}>
      <View style={{ gap: 6 }}>
        <Eyebrow>Community</Eyebrow>
        <H1>Members</H1>
      </View>
      <Muted>Manage artist accounts and review their verification status. Suspended accounts remain visible here for admin review.</Muted>
      {error ? <Notice text={error} /> : null}

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 9 }}>
        <Card style={{ flexGrow: 1, minWidth: 130, padding: 13, gap: 2 }}>
          <Muted>Total members</Muted>
          <Text style={{ color: colors.text, fontFamily: fonts.displayBold, fontSize: 25 }}>{counts.all}</Text>
        </Card>
        <Card style={{ flexGrow: 1, minWidth: 130, padding: 13, gap: 2 }}>
          <Muted>Pending</Muted>
          <Text style={{ color: colors.warn, fontFamily: fonts.displayBold, fontSize: 25 }}>{counts.pending}</Text>
        </Card>
        <Card style={{ flexGrow: 1, minWidth: 130, padding: 13, gap: 2 }}>
          <Muted>Verified</Muted>
          <Text style={{ color: colors.ok, fontFamily: fonts.displayBold, fontSize: 25 }}>{counts.verified}</Text>
        </Card>
        <Card style={{ flexGrow: 1, minWidth: 130, padding: 13, gap: 2 }}>
          <Muted>Suspended</Muted>
          <Text style={{ color: colors.velvet, fontFamily: fonts.displayBold, fontSize: 25 }}>{counts.suspended}</Text>
        </Card>
      </View>

      <Field label="Search members" value={q} onChangeText={setQ} placeholder="Name, role or city" />
      <View style={{ gap: 8 }}>
        <Text style={{ color: colors.text, fontWeight: '700', fontSize: 14 }}>Filter by account status</Text>
        <ChipRow>
          <Chip label={`All (${counts.all})`} active={statusFilter === 'all'} onPress={() => setStatusFilter('all')} />
          <Chip label={`Pending (${counts.pending})`} tone="warn" active={statusFilter === 'pending'} onPress={() => setStatusFilter('pending')} />
          <Chip label={`Verified (${counts.verified})`} tone="ok" active={statusFilter === 'verified'} onPress={() => setStatusFilter('verified')} />
          <Chip label={`Suspended (${counts.suspended})`} tone="velvet" active={statusFilter === 'suspended'} onPress={() => setStatusFilter('suspended')} />
        </ChipRow>
      </View>

      <Muted>Showing {list.length} of {counts.all} members</Muted>
      {list.length === 0 ? <Empty title="No members found" hint="Try another search or account-status filter." /> : null}
      {list.map((p) => {
        const self = p.id === me?.id;
        const status = accountStatus(p);
        const meta = statusMeta[status];
        return (
          <Card key={p.id} style={{ flexDirection: 'row', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <Avatar name={p.name} />
            <View style={{ flex: 1, minWidth: 180, gap: 4 }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 17, color: colors.text }}>{p.name}{self ? ' (you)' : ''}</Text>
              <Muted>{[p.roles.join(', '), p.city].filter(Boolean).join(' · ') || 'No details yet'}</Muted>
              <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                {p.role === 'admin' ? <Chip label="Admin" tone="brass" /> : null}
                <Chip label={meta.label} tone={meta.tone} />
              </View>
              <Muted>{meta.description}</Muted>
            </View>
            {!self ? (
              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                {status !== 'suspended' ? (
                  <Button small kind="ghost" label={p.verified ? 'Move to pending' : 'Verify'} onPress={() => run(patchPerson(p.id, { verified: !p.verified }))} />
                ) : (
                  <Button small kind="ghost" label="Review after reinstating" disabled />
                )}
                <Button small kind="ghost" label={p.role === 'admin' ? 'Remove admin' : 'Make admin'} onPress={() => run(patchPerson(p.id, { role: p.role === 'admin' ? 'user' : 'admin' }))} />
                <Button small kind={p.suspended ? 'primary' : 'danger'} label={p.suspended ? 'Reinstate' : 'Suspend'} onPress={() => run(patchPerson(p.id, { suspended: !p.suspended }))} />
              </View>
            ) : null}
          </Card>
        );
      })}
    </Screen>
  );
}
