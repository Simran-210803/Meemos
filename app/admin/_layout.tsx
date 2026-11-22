import { Ionicons } from '@expo/vector-icons';
import { Redirect, Slot, usePathname, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '../../components/Text';
import { Eyebrow, Loading, Logo } from '../../components/ui';
import { useAuth } from '../../lib/auth';
import { useStore } from '../../lib/store';
import { colors } from '../../lib/theme';
import { useTheme } from '../../lib/theme-provider';

const NAV: { href: string; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { href: '/admin', label: 'Overview', icon: 'grid-outline' },
  { href: '/admin/listings', label: 'Listings', icon: 'ticket-outline' },
  { href: '/admin/users', label: 'Members', icon: 'people-outline' },
  { href: '/admin/reports', label: 'Reports', icon: 'flag-outline' },
];

export default function AdminLayout() {
  const { loading, profile, signOut } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { reports, events, ready } = useStore();
  const { width } = useWindowDimensions();
  const path = usePathname();
  const router = useRouter();
  const wide = width >= 900;
  if (loading) return <Loading />;
  if (profile?.role !== 'admin') return <Redirect href="/admin-login" />;
  if (!ready) return <Loading />;

  const badge = (href: string) =>
    href === '/admin/reports' ? reports.filter((r) => r.status === 'open').length
    : href === '/admin/listings' ? events.filter((e) => e.status === 'pending').length : 0;

  const items = NAV.map((n) => {
    const active = path === n.href;
    const b = badge(n.href);
    return (
      <Pressable
        key={n.href}
        onPress={() => router.push(n.href as any)}
        style={{
          flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12,
          backgroundColor: active ? 'rgba(255,255,255,0.14)' : 'transparent',
        }}
      >
        <Ionicons name={n.icon} size={18} color={active ? '#fff' : 'rgba(245,240,232,0.65)'} />
        <Text style={{ color: active ? '#fff' : 'rgba(245,240,232,0.65)', fontWeight: '600', flex: wide ? 1 : undefined }}>{n.label}</Text>
        {b > 0 ? (
          <View style={{ backgroundColor: colors.velvet, borderRadius: 10, paddingHorizontal: 7, paddingVertical: 1 }}>
            <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>{b}</Text>
          </View>
        ) : null}
      </Pressable>
    );
  });

  const out = async () => { await signOut(); router.replace('/admin-login'); };
  const themeControl = (
    <Pressable
      onPress={toggleTheme}
      accessibilityRole="button"
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 9, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.10)' }}
    >
      <Ionicons name={isDark ? 'sunny-outline' : 'moon-outline'} size={17} color="#F5F0E8" />
      <Text style={{ color: '#F5F0E8', fontWeight: '600' }}>{isDark ? 'Light mode' : 'Dark mode'}</Text>
    </Pressable>
  );

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: wide ? colors.paper : colors.ink }}>
      <View style={{ flex: 1, flexDirection: wide ? 'row' : 'column', backgroundColor: colors.paper }}>
        {wide ? (
          <View style={{ width: 240, backgroundColor: colors.ink, padding: 18, gap: 6 }}>
            <Logo light size={24} />
            <Eyebrow light style={{ marginTop: 6, marginBottom: 18 }}>Admin portal</Eyebrow>
            {items}
            <View style={{ flex: 1 }} />
            {themeControl}
            <Pressable onPress={out} style={{ padding: 10 }}>
              <Text style={{ color: 'rgba(245,240,232,0.65)', fontWeight: '600' }}>Sign out</Text>
            </Pressable>
          </View>
        ) : (
          <View style={{ backgroundColor: colors.ink }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 6 }}>
              <Logo light size={20} />
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                <Pressable onPress={toggleTheme} accessibilityRole="button" accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'} style={{ padding: 6 }}>
                  <Ionicons name={isDark ? 'sunny-outline' : 'moon-outline'} size={20} color="#F5F0E8" />
                </Pressable>
                <Pressable onPress={out}><Text style={{ color: 'rgba(245,240,232,0.65)', fontWeight: '600' }}>Sign out</Text></Pressable>
              </View>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ padding: 10, gap: 6 }}>{items}</ScrollView>
          </View>
        )}
        <View style={{ flex: 1 }}><Slot /></View>
      </View>
    </SafeAreaView>
  );
}
