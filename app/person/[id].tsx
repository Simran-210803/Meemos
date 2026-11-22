import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ProfileView } from '../../components/ProfileView';
import { Empty, Screen } from '../../components/ui';
import { useStore } from '../../lib/store';

export default function PersonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { people, me } = useStore();
  const person = people.find((p) => p.id === id);
  if (!person) return <Screen><Empty title="Profile not found" hint="It may have been removed." /></Screen>;
  return <ProfileView person={person} isMe={person.id === me?.id} />;
}
