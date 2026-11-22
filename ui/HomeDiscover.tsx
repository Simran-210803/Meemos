import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, TextInput, useWindowDimensions, View } from 'react-native';
import { Nav, opportunities, photos, professionals } from './data';
import {
  Chips, Em, Eyebrow, H, Icon, IconBtn, OutlineBtn, Pic, Pulse, PrimaryBtn, ResultMeta, Screen, Scrim, SectionHead,
  Sheet, shadow, Tags, TextBtn, TopBar, Txt,
} from './kit';
import { F, tx, useTheme } from './theme';

/* =================================================================== HOME */

export function Home({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const { width } = useWindowDimensions();
  const w = Math.min(width, 480);
  const [reminders, setReminders] = useState<string[]>([]);
  const toggle = (n: string) => setReminders((c) => (c.includes(n) ? c.filter((x) => x !== n) : [...c, n]));
  const sec = { paddingTop: 30, paddingBottom: 12, paddingLeft: 20 } as const;
  const strip = { paddingRight: 20, gap: 12 } as const;

  const events = [
    { name: 'Stories in Motion', date: '04 JUN', place: 'BFI Southbank · London', image: photos.audience },
    { name: 'Directing the Body', date: '12 JUN', place: 'Sadler’s Wells · London', image: photos.dance },
    { name: 'Tanz im August', date: '08 AUG', place: 'Across Berlin', image: photos.stage },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar
        action={
          <Pressable accessibilityLabel="Notifications" onPress={() => navigate('activity')} style={{ width: 42, height: 42, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="bell" />
            <View style={{ position: 'absolute', top: 9, right: 10, width: 6, height: 6, borderRadius: 3, backgroundColor: t.burgundy, borderWidth: 1, borderColor: t.ivory }} />
          </Pressable>
        }
      />
      <Screen nav>
        {/* welcome */}
        <View style={{ paddingTop: 28, paddingHorizontal: 20, paddingBottom: 24 }}>
          <Eyebrow>TUESDAY, 24 MAY</Eyebrow>
          <H size={48} lh={0.92} style={{ marginTop: 12, marginBottom: 27 }}>{'Good morning,\n'}<Em>Amélie.</Em></H>
          <Pressable onPress={() => navigate('ai')} style={{ minHeight: 64, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: t.line, borderRadius: 9, backgroundColor: t.isDark ? 'transparent' : 'rgba(255,255,255,0.35)' }}>
            <Icon name="sparkle" color={t.burgundy} />
            <Txt style={{ ...tx(F.sans, 11, 1.4), color: t.sec, flex: 1 }}>Try “a sound designer for my short film”</Txt>
            <Icon name="arrow" color={t.burgundy} />
          </Pressable>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 11 }} contentContainerStyle={{ alignItems: 'center', gap: 7 }}>
            <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy }}>TRY</Txt>
            {['Cinematographers in Pune', 'Movement collaborators'].map((x) => (
              <Pressable key={x} onPress={() => navigate('ai')} style={{ borderBottomWidth: 1, borderColor: t.line, paddingVertical: 5 }}>
                <Txt style={tx(F.sans, 8)}>{x}</Txt>
              </Pressable>
            ))}
          </ScrollView>
          <View style={{ flexDirection: 'row', gap: 7, marginTop: 16 }}>
            {([['users', 'Community', 'community'], ['bell', 'Messages', 'activity'], ['user', 'Network', 'network']] as const).map(([ic, label, to]) => (
              <Pressable key={label} onPress={() => navigate(to)} style={{ flex: 1, minHeight: 42, borderWidth: 1, borderColor: t.line, borderRadius: 9, backgroundColor: t.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <Icon name={ic} size={16} /><Txt style={tx(F.sans, 8)}>{label}</Txt>
              </Pressable>
            ))}
          </View>
        </View>

        {/* editorial */}
        <View style={sec}>
          <View style={{ paddingRight: 20 }}><SectionHead eyebrow="CURATED FOR YOU" title="The week in motion" action="Explore" onAction={() => navigate('events')} /></View>
          <Pressable onPress={() => navigate('event')} style={{ height: 475, width: w - 40, backgroundColor: '#2c2025', borderRadius: 14, overflow: 'hidden' }}>
            <Pic uri={photos.stage} style={{ flex: 1 }} />
            <Scrim start={0.2} from={0} to={0.9} rgb="25,13,18" />
            <Txt style={{ ...tx(F.mono, 8), color: '#fff', position: 'absolute', top: 18, right: 18 }}>01 / 04</Txt>
            <View style={{ position: 'absolute', left: 22, right: 22, bottom: 25 }}>
              <Eyebrow style={{ color: '#fff' }}>FEATURED FESTIVAL · BERLIN</Eyebrow>
              <H size={48} lh={0.9} family={F.serif} style={{ color: '#fff', marginTop: 8, marginBottom: 10 }}>Tanz im August</H>
              <Txt style={{ ...tx(F.sans, 11, 1.45), color: '#fff', maxWidth: 280 }}>Radical bodies, new languages and 19 days of performance.</Txt>
            </View>
          </Pressable>
        </View>

        {/* dates */}
        <View style={sec}>
          <View style={{ paddingRight: 20 }}><SectionHead eyebrow="UPCOMING NEAR YOU" title="Dates for your diary" action="All events" onAction={() => navigate('events')} /></View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={strip}>
            {events.map((e) => {
              const on = reminders.includes(e.name);
              return (
                <View key={e.name} style={{ width: 210, padding: 10, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line, borderRadius: 14 }}>
                  <Pressable onPress={() => navigate('event')} style={{ height: 145, marginBottom: 12 }}><Pic uri={e.image} radius={9} style={{ flex: 1 }} /></Pressable>
                  <Txt style={{ ...tx(F.monoM, 8), color: t.burgundy }}>{e.date}</Txt>
                  <H size={21} family={F.serif} style={{ marginTop: 7, marginBottom: 4 }}>{e.name}</H>
                  <Txt style={{ ...tx(F.sans, 8), color: t.sec, marginBottom: 12 }}>{e.place}</Txt>
                  <Pressable onPress={() => toggle(e.name)} style={{ alignSelf: 'flex-start', minHeight: 34, paddingHorizontal: 10, borderWidth: 1, borderColor: t.line, borderRadius: 8, flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: on ? 'rgba(118,43,58,0.05)' : 'transparent' }}>
                    <Icon name={on ? 'check' : 'bell'} size={14} color={on ? t.burgundy : t.charcoal} />
                    <Txt style={{ ...tx(F.sans, 8), color: on ? t.burgundy : t.charcoal }}>{on ? 'Reminder on' : 'Be notified'}</Txt>
                  </Pressable>
                </View>
              );
            })}
          </ScrollView>
        </View>

        {/* project */}
        <View style={sec}>
          <View style={{ paddingRight: 20 }}><SectionHead eyebrow="FEATURED PROJECT" title="Work taking shape" action="View project" onAction={() => navigate('project')} /></View>
          <Pressable onPress={() => navigate('project')} style={{ width: w - 40, backgroundColor: t.surface, borderRadius: 14, overflow: 'hidden', ...shadow(0.045) }}>
            <Pic uri={photos.production} style={{ width: '100%', height: 260 }} />
            <View style={{ padding: 18 }}>
              <Txt style={tx(F.monoM, 8, undefined, 0.08)}>SHORT FILM · LONDON</Txt>
              <H size={31} family={F.serif} style={{ marginTop: 8, marginBottom: 8 }}>Notes on Falling</H>
              <Txt style={{ ...tx(F.sans, 10, 1.5), color: t.mute }}>A camera and three bodies move through one continuous choreography.</Txt>
              <Txt style={{ ...tx(F.monoM, 8, undefined, 0.08), color: t.burgundy, marginTop: 6 }}>6 CONTRIBUTORS · 4 CONFIRMED CREDITS</Txt>
            </View>
          </Pressable>
        </View>

        {/* people */}
        <View style={sec}>
          <View style={{ paddingRight: 20 }}><SectionHead eyebrow="PEOPLE TO KNOW" title="Made for collaboration" action="View all" onAction={() => navigate('discover')} /></View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={strip}>
            {professionals.map((p, i) => (
              <Pressable key={p.name} onPress={() => navigate('professional')} style={{ width: 202, paddingBottom: 15 }}>
                <View style={{ height: 250, marginBottom: 12 }}>
                  <Pic uri={p.image} radius={11} style={{ flex: 1 }} />
                  <View style={{ position: 'absolute', top: 8, left: 8, backgroundColor: t.ivory, paddingVertical: 5, paddingHorizontal: 7 }}>
                    <Txt style={{ ...tx(F.monoM, 8), textTransform: 'uppercase' }}>{p.match} match</Txt>
                  </View>
                </View>
                <Txt style={{ ...tx(F.sansSB, 15, undefined, -0.04), marginBottom: 2 }}>{p.name}</Txt>
                <Txt style={{ ...tx(F.sans, 10), color: t.mute }}>{p.role}</Txt>
                <Txt style={{ ...tx(F.sans, 10), color: t.mute }}>{p.city}</Txt>
                {i === 0 && <Txt style={{ ...tx(F.monoM, 7), color: t.success, position: 'absolute', right: 0, bottom: 17, textTransform: 'uppercase' }}>Available</Txt>}
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* openings */}
        <View style={{ ...sec, paddingBottom: 30 }}>
          <View style={{ paddingRight: 20 }}><SectionHead eyebrow="SELECTED OPENINGS" title="Your next room" action="See all" onAction={() => navigate('opportunities')} /></View>
          {opportunities.slice(0, 2).map((o, i) => (
            <Pressable key={o.title} onPress={() => navigate('opportunity')} style={{ marginRight: 20, paddingVertical: 19, borderTopWidth: 1, borderColor: t.line, flexDirection: 'row', alignItems: 'center' }}>
              <Txt style={{ ...tx(F.mono, 9), color: t.burgundy, width: 34, alignSelf: 'flex-start', marginTop: 3 }}>{`0${i + 1}`}</Txt>
              <View style={{ flex: 1 }}>
                <Txt style={{ ...tx(F.monoM, 8, undefined, 0.06), textTransform: 'uppercase' }}>{o.org}</Txt>
                <H size={16} style={{ ...tx(F.sansB, 16, undefined, -0.04), marginVertical: 6 }}>{o.title}</H>
                <Txt style={{ ...tx(F.sans, 10), color: t.mute }}>{o.meta}</Txt>
              </View>
              <Icon name="arrow" />
            </Pressable>
          ))}
        </View>

        {/* continue */}
        <View style={{ marginTop: 22, marginHorizontal: 20, marginBottom: 35, padding: 17, borderRadius: 14, backgroundColor: t.surface2, borderWidth: 1, borderColor: t.line, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 15 }}>
          <View style={{ flex: 1 }}>
            <Eyebrow>CONTINUE WHERE YOU LEFT OFF</Eyebrow>
            <H size={21} family={F.serif} style={{ marginTop: 7, marginBottom: 4 }}>Application in review</H>
            <Txt style={{ ...tx(F.sans, 8), color: t.sec }}>Lead performer · Northlight Theatre Co.</Txt>
          </View>
          <Pressable onPress={() => navigate('applications')} style={{ backgroundColor: t.btn, minHeight: 37, paddingHorizontal: 12, borderRadius: 8, flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <Txt style={{ ...tx(F.sans, 8), color: '#fff' }}>Track</Txt><Icon name="arrow" size={16} color="#fff" />
          </Pressable>
        </View>
      </Screen>
    </View>
  );
}

/* ================================================================ DISCOVER */

export function Discover({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [query, setQuery] = useState('');
  const [contentType, setContentType] = useState('People');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<string[]>(['Available now']);
  const toggleFilter = (f: string) => setFilters((c) => (c.includes(f) ? c.filter((x) => x !== f) : [...c, f]));

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    const id = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(id);
  }, [query]);

  const results = useMemo(
    () => professionals.filter((p) => `${p.name} ${p.role} ${p.city}`.toLowerCase().includes(query.toLowerCase())),
    [query],
  );
  const error = !loading && query.trim().toLowerCase() === 'offline';
  const empty = !loading && !error && !!query && results.length === 0;

  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar title="Discover" action={<IconBtn name="filter" label="Filters" selected={filters.length > 1} onPress={() => setShowFilters(true)} />} />
      <Screen nav>
        <View style={{ paddingTop: 27, paddingHorizontal: 20, paddingBottom: 20 }}>
          <H size={44} lh={0.92} style={{ marginTop: 12, marginBottom: 24 }}>{'Find the people\n'}<Em>behind the work.</Em></H>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14, flexGrow: 0 }} contentContainerStyle={{ gap: 4 }}>
            {['People', 'Projects', 'Organisations', 'Openings'].map((x) => {
              const on = contentType === x;
              return (
                <Pressable key={x} onPress={() => setContentType(x)} style={{ paddingVertical: 9, paddingHorizontal: 10, borderBottomWidth: 2, borderColor: on ? t.burgundy : 'transparent' }}>
                  <Txt style={{ ...tx(on ? F.sansB : F.sans, 9), color: on ? t.burgundy : t.charcoal }}>{x}</Txt>
                </Pressable>
              );
            })}
          </ScrollView>
          <View style={{ minHeight: 52, paddingHorizontal: 13, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, borderRadius: 9, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Icon name="search" />
            <TextInput accessibilityLabel="Search people and skills" value={query} onChangeText={setQuery} placeholder="Name, role, skill or city" placeholderTextColor={t.sec} style={{ flex: 1, ...tx(F.sans, 12), color: t.charcoal, paddingVertical: 12 }} />
            {query ? <Pressable onPress={() => setQuery('')} accessibilityLabel="Clear search"><Icon name="close" size={17} /></Pressable> : null}
          </View>
          <Chips items={['All', 'Film', 'Theatre', 'Dance', 'Music']} value={category} onChange={setCategory} />
        </View>

        <View style={{ paddingTop: 14, paddingHorizontal: 20 }}>
          <ResultMeta
            left={query ? `${contentType.toUpperCase()} RESULTS` : `RECOMMENDED ${contentType.toUpperCase()}`}
            right={loading ? 'Searching' : `${empty ? 0 : results.length || 3} creatives`}
          />
          {contentType !== 'People' ? (
            <Collections type={contentType} navigate={navigate} />
          ) : loading ? (
            <LoadingState />
          ) : error ? (
            <EmptyState error onClear={() => setQuery('')} />
          ) : empty ? (
            <EmptyState onClear={() => setQuery('')} />
          ) : (
            (query ? results : professionals).map((p) => (
              <Pressable key={p.name} onPress={() => navigate('professional')} style={{ paddingVertical: 15, borderTopWidth: 1, borderColor: t.line, flexDirection: 'row', alignItems: 'center', gap: 13 }}>
                <Pic uri={p.image} radius={11} style={{ width: 92, height: 116 }} />
                <View style={{ flex: 1 }}>
                  <Txt style={{ ...tx(F.monoM, 7, undefined, 0.05), color: t.burgundy }}>{`${p.match} MATCH · ${p.city.toUpperCase()}`}</Txt>
                  <H size={22} family={F.serif} style={{ marginTop: 6, marginBottom: 2 }}>{p.name}</H>
                  <Txt style={{ ...tx(F.sans, 10), color: t.mute, marginBottom: 10 }}>{p.role}</Txt>
                  <Tags items={['Storytelling', 'Available']} />
                </View>
                <Icon name="arrow" size={20} />
              </Pressable>
            ))
          )}
          {!query && contentType === 'People' && (
            <Pressable onPress={() => setQuery('Movement')} style={{ marginTop: 18, minHeight: 126, padding: 18, backgroundColor: t.slate, borderRadius: 14, flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
              <Icon name="sparkle" color="#fff" size={24} />
              <View style={{ flex: 1 }}>
                <Txt style={{ ...tx(F.monoM, 8, undefined, 0.1), color: '#bdc9d4' }}>Meemos MATCH</Txt>
                <H size={22} family={F.serif} style={{ color: '#fff', marginTop: 8, marginBottom: 5 }}>Describe who your project needs.</H>
                <Txt style={{ ...tx(F.sans, 9), color: 'rgba(255,255,255,0.7)' }}>Search with an idea, not a job title.</Txt>
              </View>
              <Icon name="arrow" color="#fff" size={20} />
            </Pressable>
          )}
        </View>
      </Screen>

      <Sheet visible={showFilters} onClose={() => setShowFilters(false)}>
        <View style={{ padding: 20 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
            <View><Eyebrow>REFINE DISCOVERY</Eyebrow><H size={30} family={F.serif} style={{ marginVertical: 5 }}>Find your people</H></View>
            <IconBtn name="close" onPress={() => setShowFilters(false)} />
          </View>
          {[
            { label: 'Professional role', values: ['Actor', 'Director', 'Cinematographer', 'Composer'] },
            { label: 'Experience', values: ['Emerging', '3–7 years', '8+ years'] },
            { label: 'Location', values: ['London', 'Berlin', 'Remote', 'Within 50 km'] },
            { label: 'Availability', values: ['Available now', 'Freelance', 'Open to travel'] },
          ].map((g) => (
            <View key={g.label} style={{ borderTopWidth: 1, borderColor: t.line, paddingVertical: 17 }}>
              <Txt style={{ ...tx(F.monoM, 8, undefined, 0.1), textTransform: 'uppercase', paddingTop: 0, marginBottom: 12 }}>{g.label}</Txt>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
                {g.values.map((v) => {
                  const on = filters.includes(v);
                  return (
                    <Pressable key={v} onPress={() => toggleFilter(v)} style={{ minHeight: 36, paddingHorizontal: 12, borderRadius: 20, borderWidth: 1, borderColor: on ? t.charcoal : t.line, backgroundColor: on ? t.charcoal : t.surface, flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                      {on && <Icon name="check" size={13} color={t.ivory} />}
                      <Txt style={{ ...tx(F.sans, 9), color: on ? t.ivory : t.charcoal }}>{v}</Txt>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ))}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 14 }}>
            <TextBtn label="Clear all" onPress={() => setFilters([])} style={{ width: 80 }} />
            <PrimaryBtn style={{ flex: 1 }} label={`Show ${Math.max(1, 24 - filters.length * 3)} creatives`} onPress={() => setShowFilters(false)} />
          </View>
        </View>
      </Sheet>
    </View>
  );
}

function Collections({ type, navigate }: { type: string; navigate: Nav }) {
  const t = useTheme();
  if (type === 'Projects')
    return (
      <View style={{ flexDirection: 'row', gap: 10 }}>
        {[
          { title: 'Notes on Falling', meta: 'Short film · London · 6 contributors', image: photos.production },
          { title: 'A Common Pulse', meta: 'Live music · Berlin · Open collaboration', image: photos.music },
        ].map((x) => (
          <Pressable key={x.title} onPress={() => navigate('project')} style={{ flex: 1, borderWidth: 1, borderColor: t.line, borderRadius: 12, backgroundColor: t.surface, overflow: 'hidden' }}>
            <Pic uri={x.image} style={{ width: '100%', height: 190 }} />
            <View style={{ padding: 12 }}>
              <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy }}>FEATURED PROJECT</Txt>
              <H size={20} family={F.serif} style={{ marginTop: 6, marginBottom: 4 }}>{x.title}</H>
              <Txt style={{ ...tx(F.sans, 8, 1.5), color: t.sec }}>{x.meta}</Txt>
            </View>
          </Pressable>
        ))}
      </View>
    );
  if (type === 'Organisations')
    return (
      <View>
        {[
          { mark: 'NL', tag: 'VERIFIED · THEATRE', title: 'Northlight Theatre Co.', meta: 'London · 3 open opportunities', to: 'organization' as const },
          { mark: '+', tag: 'ORGANISATION TOOLS', title: 'Create an organisation', meta: 'Build a team profile and publish opportunities.', to: 'organizationCreate' as const },
        ].map((x) => (
          <Pressable key={x.title} onPress={() => navigate(x.to)} style={{ paddingVertical: 17, borderTopWidth: 1, borderColor: t.line, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 56, height: 56, borderRadius: 12, backgroundColor: t.ink, alignItems: 'center', justifyContent: 'center' }}>
              {x.mark === '+' ? <Icon name="plus" color="#fcfaf7" /> : <Txt style={{ ...tx(F.serif, 18), color: '#fcfaf7' }}>{x.mark}</Txt>}
            </View>
            <View style={{ flex: 1 }}>
              <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy }}>{x.tag}</Txt>
              <H size={20} family={F.serif} style={{ marginTop: 6, marginBottom: 4 }}>{x.title}</H>
              <Txt style={{ ...tx(F.sans, 8, 1.5), color: t.sec }}>{x.meta}</Txt>
            </View>
            <Icon name="arrow" size={20} />
          </Pressable>
        ))}
      </View>
    );
  return (
    <View>
      {opportunities.map((o) => (
        <Pressable key={o.title} onPress={() => navigate('opportunity')} style={{ padding: 17, marginBottom: 9, borderWidth: 1, borderColor: t.line, borderRadius: 12, backgroundColor: t.surface }}>
          <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy }}>{o.org}</Txt>
          <H size={20} family={F.serif} style={{ marginTop: 6, marginBottom: 4 }}>{o.title}</H>
          <Txt style={{ ...tx(F.sans, 8, 1.5), color: t.sec, marginBottom: 12 }}>{o.meta}</Txt>
          <Tags items={o.tags} size={7} />
        </Pressable>
      ))}
    </View>
  );
}

function LoadingState() {
  const t = useTheme();
  const bar = (w: string) => <View style={{ height: 9, width: w as any, backgroundColor: t.isDark ? '#3a3236' : '#e1dbd3', marginBottom: 10 }} />;
  return (
    <View accessibilityLiveRegion="polite">
      {[1, 2, 3].map((n) => (
        <Pulse key={n} style={{ flexDirection: 'row', gap: 14, paddingVertical: 15, borderTopWidth: 1, borderColor: t.line }}>
          <View style={{ width: 92, height: 110, backgroundColor: t.isDark ? '#3a3236' : '#e1dbd3' }} />
          <View style={{ flex: 1, paddingTop: 20 }}>{bar('100%')}{bar('72%')}{bar('45%')}</View>
        </Pulse>
      ))}
      <Txt style={{ ...tx(F.mono, 9), textAlign: 'center', color: t.mute }}>Looking across the Meemos community…</Txt>
    </View>
  );
}

export function EmptyState({ onClear, error }: { onClear: () => void; error?: boolean }) {
  const t = useTheme();
  return (
    <View accessibilityRole="alert" style={{ alignItems: 'center', paddingVertical: 55, paddingHorizontal: 24, borderTopWidth: 1, borderColor: error ? 'rgba(118,43,58,0.25)' : t.line, backgroundColor: error ? 'rgba(118,43,58,0.035)' : 'transparent' }}>
      <Txt style={{ ...tx(F.monoM, 8, undefined, 0.12), color: t.burgundy }}>{error ? 'CONNECTION INTERRUPTED' : 'NO MATCHES / YET'}</Txt>
      <H size={29} lh={1} family={F.serif} style={{ marginTop: 15, marginBottom: 10, textAlign: 'center', maxWidth: 270 }}>
        {error ? 'The room went quiet for a moment.' : 'The right person may use different words.'}
      </H>
      <Txt style={{ ...tx(F.sans, 11), color: t.mute, marginBottom: 22, textAlign: 'center' }}>
        {error ? 'Your search is safe. Check your connection and try again.' : 'Try a role, craft, city or creative discipline.'}
      </Txt>
      <OutlineBtn label={error ? 'Try again' : 'Reset search'} onPress={onClear} />
    </View>
  );
}
