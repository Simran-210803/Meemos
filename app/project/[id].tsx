import { Link, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '../../components/Text';
import { Avatar, Card, Empty, H1, H2, Muted, Screen } from '../../components/ui';
import { useStore } from '../../lib/store';
import { colors, fonts } from '../../lib/theme';

export default function ProjectScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const project = useStore().projects.find((p) => p.id === id);
  if (!project) return <Screen><Empty title="Project not found" hint="It may have been removed." /></Screen>;

  return (
    <Screen max={760}>
      <H1>{project.title}</H1>
      <Muted>{[project.kind, project.year || ''].filter(Boolean).join(' · ')}</Muted>
      <Text style={{ color: colors.text, fontSize: 16, lineHeight: 24 }}>{project.synopsis}</Text>
      <H2>Cast and crew</H2>
      {project.credits.map((c, i) => {
        const row = (
          <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Avatar name={c.name} size={38} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 16, color: colors.text }}>{c.name}</Text>
              <Muted>{c.role}</Muted>
            </View>
          </Card>
        );
        return c.personId ? (
          <Link key={i} href={`/person/${c.personId}`} asChild><Pressable>{row}</Pressable></Link>
        ) : <View key={i}>{row}</View>;
      })}
    </Screen>
  );
}
