import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { TextInput } from '../../components/Text';
import { Chip, ChipRow, Empty, Eyebrow, Grid, H1, Muted, PersonCard, Screen } from '../../components/ui';
import { searchPeople } from '../../lib/search';
import { useStore } from '../../lib/store';
import { colors } from '../../lib/theme';

const ROLES = ['Actor', 'Director', 'Writer', 'Cinematographer', 'Editor', 'Lighting'];

export default function Discover() {
  const { people } = useStore();
  const [q, setQ] = useState('');
  const [role, setRole] = useState<string | undefined>();
  const list = searchPeople(q, people.filter((p) => !p.suspended), role);

  return (
    <Screen>
      <View style={{ gap: 6 }}>
        <Eyebrow>The people</Eyebrow>
        <H1>Discover people</H1>
      </View>
      <Muted>Find collaborators by role, skill or city.</Muted>
      <View style={s.search}>
        <Ionicons name="search" size={18} color={colors.muted} />
        <TextInput value={q} onChangeText={setQ} placeholder="Name, skill or city" placeholderTextColor={colors.muted} style={s.input} />
      </View>
      <ChipRow>
        {ROLES.map((r) => <Chip key={r} label={r} active={role === r} onPress={() => setRole(role === r ? undefined : r)} />)}
      </ChipRow>
      {list.length ? <Grid>{list.map((p) => <PersonCard key={p.id} person={p} />)}</Grid> : (
        <Empty title="No one matches yet" hint="Try a different role or a broader search." />
      )}
    </Screen>
  );
}

const s = StyleSheet.create({
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.line, borderRadius: 14, paddingHorizontal: 14 },
  input: { flex: 1, paddingVertical: 13, fontSize: 16, color: colors.text, outlineStyle: 'none' as any },
});
