import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from './Text';
import { Logo } from './ui';
import { useAuth } from '../lib/auth';
import { colors, fonts } from '../lib/theme';

/** Desktop browser navigation (phones use the bottom tab bar instead). */
export function TopNav({ state, descriptors }: any) {
  const { signOut } = useAuth();
  const router = useRouter();
  const go = (name: string) => router.navigate((name === 'index' ? '/' : `/${name}`) as any);

  return (
    <View style={{ backgroundColor: colors.ink, alignItems: 'center' }}>
      <View style={{ width: '100%', maxWidth: 1040, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, height: 64, gap: 4 }}>
        <View style={{ marginRight: 24 }}><Logo light size={22} /></View>
        {state.routes.map((route: any, i: number) => {
          const active = state.index === i;
          const label = descriptors[route.key]?.options?.title ?? route.name;
          return (
            <Pressable
              key={route.key}
              onPress={() => go(route.name)}
              style={({ pressed, hovered }: any) => ({
                paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999,
                backgroundColor: active ? 'rgba(255,255,255,0.14)' : pressed || hovered ? 'rgba(255,255,255,0.08)' : 'transparent',
              })}
            >
              <Text style={{ color: active ? '#fff' : 'rgba(245,240,232,0.65)', fontWeight: '600', fontSize: 14 }}>{label}</Text>
            </Pressable>
          );
        })}
        <View style={{ flex: 1 }} />
        <Pressable onPress={async () => { await signOut(); router.replace('/login'); }} style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
          <Ionicons name="log-out-outline" size={18} color="rgba(245,240,232,0.65)" />
          <Text style={{ color: 'rgba(245,240,232,0.65)', fontSize: 14, fontWeight: '600' }}>Sign out</Text>
        </Pressable>
      </View>
    </View>
  );
}
