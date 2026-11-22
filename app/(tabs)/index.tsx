import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Text, TextInput } from '../../components/Text';
import { Button, Card, Chip, ChipRow, Empty, Eyebrow, EventCard, Grid, H2, Muted, Notice, PersonCard, Screen, SectionHead } from '../../components/ui';
import { aiRecommend, aiSearch } from '../../lib/ai';
import { fromAi, parseQuery, ParsedQuery, recommend, searchEvents, searchPeople } from '../../lib/search';
import { useStore } from '../../lib/store';
import { colors, fonts } from '../../lib/theme';

const EXAMPLES = ['free workshop this month', 'auditions for a street play', 'film competition with no fee', 'how do I post an audition?'];

// Clearly labelled sample listings for preview environments with no approved live listings.
const DEMO_LISTINGS = [
  { type: 'AUDITION', title: 'Casting Call: The Last Monsoon', organizer: 'Blue Kite Films', city: 'Raipur, Chhattisgarh', date: '12 Dec 2026', fee: 'No application fee', detail: 'Looking for 18–30 year-old actors for lead and supporting roles in a short drama.' },
  { type: 'WORKSHOP', title: 'Acting for the Camera — Weekend Lab', organizer: 'Theatre Room Collective', city: 'Raipur, Chhattisgarh', date: '6 Dec 2026', fee: '₹499 participation', detail: 'A practical beginner-friendly session on screen presence, audition sides and camera technique.' },
  { type: 'FILM COMPETITION', title: '48-Hour Student Film Challenge', organizer: 'Frame by Frame Network', city: 'Bhilai, Chhattisgarh', date: '20 Dec 2026', fee: 'Free entry', detail: 'Create a short film in 48 hours. Open to student filmmakers and first-time teams.' },
  { type: 'ONLINE LAB', title: 'Writing a Short Film: Story to Script', organizer: 'Open Screen Studio', city: 'Online', date: '9 Dec 2026', fee: 'Free workshop', detail: 'Develop a compact story idea into a shoot-ready short-film screenplay.' },
];
const ROUTES: Record<string, string> = {
  'new-listing': '/new-listing', 'edit-profile': '/edit-profile', 'new-project': '/new-project',
  opportunities: '/opportunities', discover: '/discover',
};

interface AiResult { q: string; parsed: ParsedQuery; help?: string; goto?: string }

export default function Home() {
  const { events, people, me, error, aiEnabled, applications } = useStore();
  const router = useRouter();
  const live = useMemo(() => events.filter((e) => e.status === 'live'), [events]);
  const visible = useMemo(() => people.filter((p) => !p.suspended), [people]);

  const [q, setQ] = useState('');
  const searching = q.trim().length > 0;

  // Instant keyword search first, replaced by the AI's understanding when it arrives.
  const cities = useMemo(() => Array.from(new Set(live.map((e) => e.city).filter((c) => c && c !== 'Online'))), [live]);
  const local = useMemo(() => parseQuery(q, cities), [q, cities]);
  const [ai, setAi] = useState<AiResult | null>(null);
  const [aiBusy, setAiBusy] = useState(false);

  useEffect(() => {
    setAi(null);
    const text = q.trim();
    if (!aiEnabled || text.length < 3) { setAiBusy(false); return; }
    let cancelled = false;
    setAiBusy(true);
    const t = setTimeout(async () => {
      try {
        const r = await aiSearch(text);
        if (!cancelled) setAi({ q: text, parsed: fromAi(r), help: r.help, goto: r.goto });
      } catch {
        // keep the keyword results
      } finally {
        if (!cancelled) setAiBusy(false);
      }
    }, 700);
    return () => { cancelled = true; clearTimeout(t); };
  }, [q, aiEnabled]);

  const parsed = ai?.parsed ?? local;
  const helpOnly = Boolean(ai?.help) && ai!.parsed.chips.length === 0;
  const eventResults = useMemo(() => (searching && !helpOnly ? searchEvents(parsed, live) : []), [searching, helpOnly, parsed, live]);
  const peopleResults = useMemo(
    () => (searching && !helpOnly && parsed.keywords.length ? searchPeople(parsed.keywords.join(' '), visible) : []),
    [searching, helpOnly, parsed, visible],
  );

  // Personalised picks: AI when available, simple profile matching otherwise.
  const [aiPicks, setAiPicks] = useState<{ id: string; reason: string }[] | null>(null);
  const [picksBusy, setPicksBusy] = useState(false);
  const profileSig = me ? JSON.stringify([me.roles, me.skills, me.interests, me.city, me.bio]) : '';
  useEffect(() => {
    if (!aiEnabled || !me) return;
    let cancelled = false;
    setPicksBusy(true);
    aiRecommend()
      .then((r) => { if (!cancelled) setAiPicks(r.picks.length ? r.picks : null); })
      .catch(() => { if (!cancelled) setAiPicks(null); })
      .finally(() => { if (!cancelled) setPicksBusy(false); });
    return () => { cancelled = true; };
  }, [aiEnabled, profileSig, live.length]);

  const picks = useMemo(() => {
    if (aiPicks) return aiPicks.map((p) => ({ event: live.find((e) => e.id === p.id)!, reason: p.reason })).filter((p) => p.event);
    return me ? recommend(me, live) : [];
  }, [aiPicks, live, me]);
  const lastApp = useMemo(
    () => [...(applications ?? [])].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))[0],
    [applications],
  );
  const lastEvent = lastApp ? events.find((e) => e.id === lastApp.eventId) : undefined;
  const profileEmpty = Boolean(me) && !me!.roles.length && !me!.skills.length && !me!.interests.length && !me!.city;

  return (
    <Screen>
      {error ? <Notice text={`Could not load data: ${error}`} /> : null}
      <View style={s.hero}>
        <View style={[s.glow, { backgroundColor: colors.brass, top: -70, right: -40 }]} />
        <View style={[s.glow, { backgroundColor: colors.velvet, bottom: -90, right: 120, width: 200, height: 200 }]} />
        <Eyebrow light>{new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</Eyebrow>
        <Text style={s.eyebrow}>{me?.name ? `Hello, ${me.name.split(' ')[0]}` : 'Welcome'}</Text>
        <Text style={s.heroTitle}>What's on stage next?</Text>
        <View style={s.search}>
          <Ionicons name="sparkles" size={18} color={colors.brass} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder={aiEnabled ? 'Ask in your own words' : 'Search opportunities'}
            placeholderTextColor={colors.muted}
            style={s.input}
            autoCorrect={false}
          />
          {aiBusy ? <ActivityIndicator size="small" color={colors.brass} /> : null}
          {searching ? (
            <Pressable onPress={() => setQ('')} hitSlop={10}>
              <Ionicons name="close-circle" size={20} color={colors.muted} />
            </Pressable>
          ) : null}
        </View>
        {!searching ? <ChipRow>{(aiEnabled ? EXAMPLES : EXAMPLES.slice(0, 3)).map((x) => <Chip key={x} tone="dark" label={x} onPress={() => setQ(x)} />)}</ChipRow> : null}
      </View>

      {searching ? (
        <>
          {ai?.help ? (
            <Card style={{ backgroundColor: colors.brassSoft, borderColor: colors.brassSoft, gap: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Ionicons name="sparkles" size={16} color={colors.brass} />
                <Text style={{ fontWeight: '700', color: colors.text }}>Here's how</Text>
              </View>
              <Text style={{ color: colors.text, lineHeight: 22 }}>{ai.help}</Text>
              {ai.goto && ROUTES[ai.goto] ? (
                <View style={{ alignItems: 'flex-start' }}><Button small label="Take me there" onPress={() => router.push(ROUTES[ai.goto!] as any)} /></View>
              ) : null}
            </Card>
          ) : null}

          {!helpOnly ? (
            <>
              <Card style={{ backgroundColor: colors.brassSoft, borderColor: colors.brassSoft }}>
                <Muted style={{ color: colors.text }}>{ai ? 'Understood your search as' : aiBusy ? 'Reading your search…' : 'Searching for'}</Muted>
                <ChipRow>{parsed.chips.length ? parsed.chips.map((c) => <Chip key={c} label={c} tone="brass" />) : <Muted>Everything</Muted>}</ChipRow>
              </Card>
              <H2>Opportunities ({eventResults.length})</H2>
              {eventResults.length ? (
                <Grid>{eventResults.map((e) => <EventCard key={e.id} event={e} />)}</Grid>
              ) : (
                <Empty title="No open listings match" hint="Try removing a filter, like the city or the deadline." />
              )}
              {peopleResults.length ? (
                <>
                  <H2>People ({peopleResults.length})</H2>
                  <Grid>{peopleResults.map((p) => <PersonCard key={p.id} person={p} />)}</Grid>
                </>
              ) : null}
            </>
          ) : null}
        </>
      ) : (
        <>
          {lastApp && lastEvent ? (
            <Card style={{ backgroundColor: colors.sand, borderColor: colors.sand, gap: 6 }}>
              <Eyebrow>Continue where you left off</Eyebrow>
              <Text style={{ fontFamily: fonts.display, fontSize: 24, lineHeight: 26, letterSpacing: -0.5, color: colors.text }}>
                Application {lastApp.status || 'submitted'}
              </Text>
              <Muted style={{ color: colors.text }}>{lastEvent.title}</Muted>
              <View style={{ alignItems: 'flex-start', marginTop: 4 }}>
                <Button small kind="secondary" label="View listing" onPress={() => router.push(`/event/${lastEvent.id}` as any)} />
              </View>
            </Card>
          ) : null}
          <SectionHead
            eyebrow="Curated for you"
            title="For you"
            right={<View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              {aiPicks ? <Chip label="Picked by AI" tone="brass" /> : null}
              {picksBusy ? <ActivityIndicator size="small" color={colors.brass} /> : null}
            </View>}
          />
          {profileEmpty ? (
            <Card style={{ gap: 8 }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 17, color: colors.text }}>Get opportunities matched to you</Text>
              <Muted>Add what you do, your skills, interests and city. Recommendations get much better once your profile is filled in.</Muted>
              <View style={{ alignItems: 'flex-start' }}><Button small label="Complete my profile" onPress={() => router.push('/edit-profile')} /></View>
            </Card>
          ) : null}
          {picks.length ? (
            <Grid>{picks.map(({ event, reason }) => <EventCard key={event.id} event={event} reason={reason} />)}</Grid>
          ) : (
            <View style={{ gap: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                <Chip label="DEMO PREVIEW" tone="brass" />
                <Muted>Sample listings — not live opportunities</Muted>
              </View>
              <Grid>
                {DEMO_LISTINGS.map((item) => (
                  <Card key={item.title} style={{ gap: 9, minHeight: 190 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <Text style={{ color: colors.velvet, fontFamily: fonts.monoM, fontSize: 10, letterSpacing: 1 }}>{item.type}</Text>
                      <Ionicons name="sparkles-outline" size={15} color={colors.brass} />
                    </View>
                    <Text style={{ color: colors.text, fontFamily: fonts.display, fontSize: 21, lineHeight: 25 }}>{item.title}</Text>
                    <Text style={{ color: colors.muted, fontSize: 12 }}>{item.organizer} · {item.city}</Text>
                    <Text style={{ color: colors.text, fontSize: 13, lineHeight: 19 }}>{item.detail}</Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 6, marginTop: 'auto', paddingTop: 7, borderTopWidth: 1, borderTopColor: colors.line }}>
                      <Text style={{ color: colors.text, fontSize: 12, fontWeight: '700' }}>{item.fee}</Text>
                      <Text style={{ color: colors.muted, fontSize: 12 }}>Date: {item.date}</Text>
                    </View>
                  </Card>
                ))}
              </Grid>
            </View>
          )}
        </>
      )}
    </Screen>
  );
}

const s = StyleSheet.create({
  hero: { backgroundColor: colors.ink, borderRadius: 24, padding: 24, gap: 14, overflow: 'hidden' },
  glow: { position: 'absolute', width: 220, height: 220, borderRadius: 110, opacity: 0.28 },
  eyebrow: { color: 'rgba(245,240,232,0.78)', fontSize: 15 },
  heroTitle: { color: '#fff', fontFamily: fonts.displayBold, fontSize: 34, lineHeight: 40 },
  search: {
    flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff',
    borderRadius: 14, paddingHorizontal: 14, paddingVertical: 2,
  },
  input: { flex: 1, paddingVertical: 13, fontSize: 16, color: colors.text, outlineStyle: 'none' as any },
});
