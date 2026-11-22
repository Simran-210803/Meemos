import React from 'react';
import { Redirect } from 'expo-router';
import { Loading } from '../components/ui';
import { useAuth } from '../lib/auth';

/**
 * App entry: skip the extra marketing/welcome page.
 * Signed-in users go directly to their workspace; new users go to sign in.
 */
export default function Index() {
  const { loading, profile } = useAuth();

  if (loading) return <Loading />;
  if (profile?.role === 'admin') return <Redirect href="/admin" />;
  if (profile) return <Redirect href="/(tabs)" />;
  return <Redirect href="/login" />;
}
