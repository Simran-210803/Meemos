import { Link, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ProfileView } from '../../components/ProfileView';
import { Text } from '../../components/Text';
import { Button, Card, Chip, H2, Muted } from '../../components/ui';
import { useAuth } from '../../lib/auth';
import { formatDate, typeLabel } from '../../lib/format';
import { useStore } from '../../lib/store';
import { colors, fonts } from '../../lib/theme';
import { useTheme } from '../../lib/theme-provider';

export default function Profile() {
  const { me, events, applications, savedIds } = useStore();
  const { signOut } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();
  const router = useRouter();
  if (!me) return null;

  const mine = events.filter((e) => e.postedBy === me.id);
  const saved = events.filter((e) => savedIds.includes(e.id));
  const row = (id: string, title: string, meta: string, chip?: React.ReactNode) => (
    <Link key={id} href={`/event/${id}`} asChild>
      <Pressable>
        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
            <Text style={{ fontFamily: fonts.display, fontSize: 16, color: colors.text, flex: 1 }}>{title}</Text>
            {chip}
          </View>
          <Muted>{meta}</Muted>
        </Card>
      </Pressable>
    </Link>
  );

  return (
    <ProfileView
      person={me}
      isMe
      footer={
        <>
          <Card style={{ marginBottom: 14, gap: 10 }}>
            <Text style={{ fontFamily: fonts.medium, color: colors.text, fontSize: 15 }}>Your Meemos</Text>
            {[
              ['messages', 'Messages', 'chatbubble-ellipses-outline'],
              ['community', 'Community', 'planet-outline'],
              ['network', 'My network', 'people-outline'],
              ['portfolio', 'Portfolio', 'briefcase-outline'],
              ['organization', 'Organisation', 'business-outline'],
              ['activity', 'Activity', 'pulse-outline'],
              ['saved', 'Saved', 'bookmark-outline'],
              ['applications', 'Applications', 'document-text-outline'],
              ['settings', 'Settings', 'settings-outline'],
            ].map(([route, label, icon]) => (
              <Pressable key={route} onPress={() => router.push(`/${route}` as any)} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 9, gap: 10 }}>
                <Ionicons name={icon as any} size={18} color={colors.velvet} />
                <Text style={{ color: colors.text, flex: 1 }}>{label}</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.muted} />
              </Pressable>
            ))}
          </Card>
          <Card style={{ marginBottom: 14, gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={{ fontFamily: fonts.medium, color: colors.text, fontSize: 15 }}>Appearance</Text>
                <Muted>{isDark ? 'Dark mode is enabled' : 'Light mode is enabled'}</Muted>
              </View>
              <Button label={theme === 'dark' ? 'Dark' : 'Light'} kind="secondary" icon={theme === 'dark' ? 'moon' : 'sunny'} onPress={toggleTheme} />
            </View>
            <Muted>Your preference is saved on this device.</Muted>
          </Card>
          <H2>My applications ({applications.length})</H2>
          {applications.length === 0 ? <Muted>You have not applied to anything yet.</Muted> : applications.map((a) => {
            const e = events.find((x) => x.id === a.eventId);
            return row(a.eventId, e?.title ?? 'Listing no longer available', `Applied ${formatDate(a.createdAt.slice(0, 10))}`, <Chip label="Submitted" tone="ok" />);
          })}

          <H2>Saved ({saved.length})</H2>
          {saved.length === 0 ? <Muted>Save listings to find them here later.</Muted> : saved.map((e) => row(e.id, e.title, `${typeLabel[e.type]} · ${e.city}`))}

          <H2>My listings ({mine.length})</H2>
          {mine.length === 0 ? <Muted>Opportunities you post appear here with their review status.</Muted> : mine.map((e) =>
            row(e.id, e.title, `${typeLabel[e.type]} · closes ${formatDate(e.deadline)}`,
              <Chip label={e.status === 'live' ? 'Live' : e.status === 'pending' ? 'In review' : 'Removed'} tone={e.status === 'live' ? 'ok' : e.status === 'pending' ? 'warn' : 'velvet'} />))}

          <View style={{ marginTop: 12 }}>
            <Button label="Sign out" kind="ghost" icon="log-out-outline" onPress={async () => { await signOut(); router.replace('/login'); }} />
          </View>
        </>
      }
    />
  );
}
