import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Nav, opportunities, photos } from './data';
import {
  Chips, Em, Eyebrow, H, Icon, IconBtn, OutlineBtn, Pic, PrimaryBtn, ResultMeta, Screen, Scrim, SectionHead,
  StickyAction, Tags, TopBar, Txt, B,
} from './kit';
import { F, tx, useTheme } from './theme';

/** Shared: hero image with glass back/share buttons and a bottom-left title block. */
export function Hero({ uri, onBack, height, children, topShade = true }: {
  uri: string; onBack: () => void; height: number; children?: React.ReactNode; topShade?: boolean;
}) {
  const ins = useSafeAreaInsets();
  return (
    <View style={{ height, backgroundColor: '#2c2025' }}>
      <StatusBar style="light" />
      <Pic uri={uri} style={{ flex: 1 }} />
      {topShade ? <Scrim start={0} end={0.4} from={0.34} to={0} rgb="0,0,0" /> : null}
      <Scrim start={0.4} from={0} to={0.56} rgb="20,10,14" />
      <View style={{ position: 'absolute', top: 18 + ins.top, left: 16, right: 16, flexDirection: 'row', justifyContent: 'space-between' }}>
        <IconBtn name="back" glass onPress={onBack} label="Go back" />
        <IconBtn name="share" glass label="Share" />
      </View>
      {children}
    </View>
  );
}

/* ================================================================ EVENTS */

export function Events({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [saved, setSaved] = useState<string[]>([]);
  const [calendar, setCalendar] = useState(false);
  const [tab, setTab] = useState('For you');
  const list = [
    { date: '08–26 AUG', title: 'Tanz im August', type: 'Festival · Berlin', image: photos.stage },
    { date: '04 JUN', title: 'Stories in Motion', type: 'Screening · London', image: photos.theatre },
    { date: '12 JUN', title: 'Directing the Body', type: 'Workshop · Paris', image: photos.dance },
  ];
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar title="Events" action={<IconBtn name="calendar" label="Toggle calendar view" selected={calendar} onPress={() => setCalendar(!calendar)} />} />
      <Screen nav>
        <View style={{ paddingTop: 27, paddingHorizontal: 20, paddingBottom: 20 }}>
          <Eyebrow>WHERE CULTURE GATHERS</Eyebrow>
          <H size={44} lh={0.92} style={{ marginTop: 12, marginBottom: 24 }}>{'See what’s\n'}<Em>happening.</Em></H>
        </View>
        <Chips pad items={['For you', 'Nearby', 'This month', 'Saved']} value={tab} onChange={setTab} />

        {calendar && (
          <View style={{ marginHorizontal: 20, marginBottom: 25, padding: 16, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line, borderRadius: 14 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
              <Icon name="back" size={16} />
              <Txt style={tx(F.monoM, 9, undefined, 0.1)}>JUNE 2026</Txt>
              <Icon name="arrow" size={16} />
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((x, i) => (
                <View key={`h${i}`} style={{ width: `${100 / 7}%`, aspectRatio: 1, alignItems: 'center', justifyContent: 'center' }}>
                  <Txt style={{ ...tx(F.monoM, 7), color: t.mute }}>{x}</Txt>
                </View>
              ))}
              {Array.from({ length: 30 }, (_, i) => {
                const ev = [4, 12, 18, 26].includes(i + 1);
                return (
                  <View key={i} style={{ width: `${100 / 7}%`, aspectRatio: 1, padding: 2 }}>
                    <View style={{ flex: 1, borderRadius: 99, alignItems: 'center', justifyContent: 'center', backgroundColor: ev ? t.btn : 'transparent' }}>
                      <Txt style={{ ...tx(F.sans, 9), color: ev ? '#fff' : t.charcoal }}>{i + 1}</Txt>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
          {list.map((e, i) => {
            const on = saved.includes(e.title);
            return (
              <View key={e.title} style={{ borderTopWidth: 1, borderColor: t.line, paddingVertical: 14 }}>
                <Pressable onPress={() => navigate('event')} style={{ flexDirection: 'row', gap: 15 }}>
                  <Pic uri={e.image} radius={11} style={{ width: 126, height: 150 }} />
                  <View style={{ flex: 1 }}>
                    <Txt style={{ ...tx(F.monoM, 8), color: t.burgundy }}>{e.date}</Txt>
                    <H size={25} lh={1} family={F.serif} style={{ marginTop: 9, marginBottom: 5 }}>{e.title}</H>
                    <Txt style={{ ...tx(F.sans, 9), color: t.mute, marginBottom: 8 }}>{e.type}</Txt>
                    {i === 0 && (
                      <View style={{ alignSelf: 'flex-start', borderWidth: 1, borderColor: t.brass, paddingVertical: 4, paddingHorizontal: 6 }}>
                        <Txt style={{ ...tx(F.monoM, 7), color: t.brassText }}>EDITOR’S PICK</Txt>
                      </View>
                    )}
                  </View>
                </Pressable>
                <Pressable accessibilityLabel="Save event" onPress={() => setSaved(on ? saved.filter((x) => x !== e.title) : [...saved, e.title])}
                  style={{ position: 'absolute', right: 0, bottom: 13, width: 38, height: 38, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="bookmark" filled={on} color={on ? t.burgundy : t.charcoal} />
                </Pressable>
              </View>
            );
          })}
        </View>
      </Screen>
    </View>
  );
}

/* ========================================================== OPPORTUNITIES */

export function Opportunities({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [filter, setFilter] = useState('Recommended');
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar title="Opportunities" action={
        <Pressable onPress={() => navigate('applications')} hitSlop={8}>
          <Txt style={{ ...tx(F.sansSB, 9), textDecorationLine: 'underline' }}>My applications</Txt>
        </Pressable>
      } />
      <Screen nav>
        <View style={{ paddingTop: 27, paddingHorizontal: 20, paddingBottom: 15 }}>
          <Eyebrow>OPEN CALLS · PAID WORK · COLLABORATIONS</Eyebrow>
          <H size={44} lh={0.92} style={{ marginTop: 12, marginBottom: 24 }}>{'Enter the\n'}<Em>next room.</Em></H>
        </View>
        <Chips pad items={['Recommended', 'Jobs', 'Auditions', 'Collaborate']} value={filter} onChange={setFilter} />
        <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
          <View style={{ marginTop: 8 }}><ResultMeta left="12 MATCHED TO YOUR PRACTICE" right="Updated today" /></View>
          {opportunities.map((o, i) => (
            <Pressable key={o.title} onPress={() => navigate('opportunity')} style={{ borderTopWidth: 1, borderColor: t.line, paddingTop: 20, paddingBottom: 24 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Txt style={{ ...tx(F.mono, 9), color: t.burgundy }}>{`0${i + 1}`}</Txt>
                <Txt style={{ ...tx(F.monoM, 8, undefined, 0.08), color: t.burgundy }}>{i === 0 ? '96% MATCH' : i === 1 ? 'NEW TODAY' : 'CLOSES IN 5 DAYS'}</Txt>
                <View style={{ width: 25, alignItems: 'flex-end' }}><Icon name="bookmark" color={t.burgundy} /></View>
              </View>
              <H size={27} lh={1.05} family={F.serif} style={{ marginTop: 18, marginBottom: 6, maxWidth: 320 }}>{o.title}</H>
              <Txt style={{ ...tx(F.sansSB, 10), marginBottom: 5 }}>{o.org}</Txt>
              <Txt style={{ ...tx(F.sans, 10), color: t.mute, marginBottom: 13 }}>{o.meta}</Txt>
              <Tags items={o.tags} />
            </Pressable>
          ))}
        </View>
      </Screen>
    </View>
  );
}

/* ============================================================ EVENT DETAIL */

export function EventDetail({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const { height } = useWindowDimensions();
  const [saved, setSaved] = useState(false);
  const [reminder, setReminder] = useState(false);
  const Row = ({ icon, title, note }: { icon: 'location' | 'clock'; title: string; note: string }) => (
    <View style={{ flexDirection: 'row', gap: 12, paddingVertical: 13, borderTopWidth: 1, borderColor: t.line }}>
      <Icon name={icon} />
      <View style={{ gap: 3 }}><Txt style={tx(F.sansB, 11)}>{title}</Txt><Txt style={{ ...tx(F.sans, 9), color: t.mute }}>{note}</Txt></View>
    </View>
  );
  const Fact = ({ k, v, n, last }: { k: string; v: string; n: string; last?: boolean }) => (
    <View style={{ gap: 4, paddingVertical: 14, borderBottomWidth: last ? 0 : 1, borderColor: t.line }}>
      <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy }}>{k}</Txt><Txt style={tx(F.sansB, 10)}>{v}</Txt><Txt style={{ ...tx(F.sans, 8), color: t.sec }}>{n}</Txt>
    </View>
  );
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <Screen sticky>
        <Hero uri={photos.stage} onBack={() => navigate('events')} height={Math.max(440, height * 0.56)}>
          <View style={{ position: 'absolute', left: 20, bottom: 24 }}>
            <Txt style={{ ...tx(F.monoM, 8, undefined, 0.11), color: '#fff' }}>FESTIVAL · BERLIN</Txt>
            <H size={57} lh={0.84} style={{ color: '#fff', marginTop: 12 }}>{'Tanz im\n'}<Em>August.</Em></H>
          </View>
        </Hero>
        <View style={{ paddingTop: 30, paddingHorizontal: 20, paddingBottom: 40 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderColor: t.line, paddingBottom: 19 }}>
            <Txt style={tx(F.serif, 44)}>08</Txt>
            <Txt style={{ ...tx(F.monoM, 8, 1.5), flex: 1 }}>{'AUG\n— 26 AUG'}</Txt>
            <Txt style={tx(F.monoM, 8, 1.5)}>2026</Txt>
          </View>
          <Txt style={{ ...tx(F.serif, 20, 1.42), marginVertical: 27 }}>Berlin’s international festival for contemporary dance—a meeting place for radical bodies and new choreographic languages.</Txt>
          <View style={{ marginBottom: 30 }}>
            <Row icon="location" title="Across Berlin" note="HAU Hebbel am Ufer + 8 venues" />
            <Row icon="clock" title="19 days · 42 performances" note="Various times" />
          </View>
          <Pressable onPress={() => setReminder(!reminder)} style={{ borderWidth: 1, borderColor: reminder ? t.burgundy : t.line, borderRadius: 11, backgroundColor: t.surface, padding: 14, flexDirection: 'row', gap: 10, marginTop: -10, marginBottom: 30 }}>
            <Icon name={reminder ? 'check' : 'bell'} color={reminder ? t.burgundy : t.charcoal} />
            <View style={{ flex: 1, gap: 4 }}>
              <Txt style={{ ...tx(F.sansB, 10), color: reminder ? t.burgundy : t.charcoal }}>{reminder ? 'Event reminder is on' : 'Be notified about this event'}</Txt>
              <Txt style={{ ...tx(F.sans, 8), color: t.sec }}>{reminder ? 'We’ll notify you when booking opens.' : 'Get programme and booking updates.'}</Txt>
            </View>
          </Pressable>
          <Pic uri={photos.dance} radius={11} style={{ width: '100%', height: 340, marginBottom: 36 }} />
          <SectionHead eyebrow="ABOUT" title="A city in motion" />
          <Txt style={{ ...tx(F.serif, 16, 1.65), color: t.isDark ? '#c5b9b0' : '#514a4d' }}>For three weeks, established icons and new voices transform theatres, museums and unexpected spaces across Berlin. The 2026 programme asks how bodies remember—and how movement can imagine otherwise.</Txt>
          <View style={{ marginVertical: 30, backgroundColor: t.surface2, paddingVertical: 5, paddingHorizontal: 16, borderRadius: 12 }}>
            <Fact k="ORGANISER" v="HAU Hebbel am Ufer" n="Verified cultural organisation" />
            <Fact k="REGISTRATION" v="Programme booking opens 10 June" n="Individual performance fees vary" />
            <Fact k="ACCESS" v="Step-free venues available" n="Access details listed per performance" last />
          </View>
          <SectionHead eyebrow="SELECTED PROGRAMME" title="Opening week" />
          <View>
            <Fact k="08 AUG · 19:30" v="Festival opening programme" n="HAU1 · 110 min" />
            <Fact k="09 AUG · 18:00" v="New choreographic voices" n="Radialsystem · 75 min" />
            <Fact k="10 AUG · 14:00" v="Artist encounter" n="Free with registration" last />
          </View>
        </View>
      </Screen>
      <StickyAction split>
        <OutlineBtn style={{ width: 110 }} icon={saved ? 'check' : 'bookmark'} label={saved ? 'Saved' : 'Save'} onPress={() => setSaved(!saved)} />
        <PrimaryBtn style={{ flex: 1 }} label="View programme" />
      </StickyAction>
    </View>
  );
}

/* ====================================================== OPPORTUNITY DETAIL */

export function OpportunityDetail({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [saved, setSaved] = useState(false);
  const facts = [['LOCATION', 'London, UK'], ['FEE', '£760 / week'], ['DATES', '12 Jun — 28 Jul'], ['DEADLINE', '31 May, 18:00']];
  const req = [
    { i: 'check' as const, b: 'Meemos profile', s: 'Biography, experience and verified credits' },
    { i: 'image' as const, b: 'Selected portfolio work', s: 'Choose up to three relevant items' },
    { i: 'briefcase' as const, b: 'Supporting note', s: 'Maximum 500 words · PDF optional' },
  ];
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => navigate('opportunities')} action={<IconBtn name={saved ? 'check' : 'bookmark'} selected={saved} onPress={() => setSaved(!saved)} />} />
      <Screen sticky>
        <View style={{ paddingTop: 30, paddingHorizontal: 20, paddingBottom: 20 }}>
          <Eyebrow>96% MATCH · AUDITION</Eyebrow>
          <H size={40} lh={0.96} style={{ marginTop: 14, marginBottom: 12 }}>{'Lead performer for\n'}<Em>“Salt / Water”</Em></H>
          <Txt style={{ ...tx(F.sansSB, 12), marginBottom: 29 }}>Northlight Theatre Co.</Txt>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', borderTopWidth: 1, borderColor: t.line }}>
            {facts.map(([k, v], i) => (
              <View key={k} style={{ width: '50%', gap: 6, paddingVertical: 15, paddingLeft: i % 2 ? 15 : 0, borderBottomWidth: 1, borderRightWidth: i % 2 ? 0 : 1, borderColor: t.line }}>
                <Txt style={{ ...tx(F.monoM, 8), color: t.mute }}>{k}</Txt><Txt style={tx(F.sansB, 11)}>{v}</Txt>
              </View>
            ))}
          </View>

          <View style={{ flexDirection: 'row', gap: 13, padding: 19, backgroundColor: t.slate, borderRadius: 14, marginTop: 25, marginBottom: 35 }}>
            <Icon name="sparkle" color="#fff" />
            <View style={{ flex: 1 }}>
              <Txt style={{ ...tx(F.monoM, 8), color: '#cbd4dc' }}>WHY IT MATCHES</Txt>
              <Txt style={{ ...tx(F.sans, 11, 1.5), color: '#fff', marginTop: 7 }}>Your movement training, devised theatre credits and location align with this call.</Txt>
            </View>
          </View>

          <View style={{ marginTop: 0 }}><SectionHead eyebrow="THE PROJECT" title="About the work" /></View>
          <Txt style={{ ...tx(F.serif, 16, 1.65), color: t.isDark ? '#c5b9b0' : '#514a4d' }}>An ensemble-led new work exploring coastal memory, grief and ritual. The production combines text, live sound and highly physical movement.</Txt>
          <View style={{ marginTop: 33 }}><SectionHead eyebrow="WHO THEY NEED" title="The role" /></View>
          {['Strong movement or dance background', 'Experience with devised performance', 'Playing age 28–38', 'Comfortable contributing to new writing'].map((x) => (
            <View key={x} style={{ flexDirection: 'row', gap: 8, paddingLeft: 4 }}><Txt style={tx(F.sans, 12, 2)}>•</Txt><Txt style={tx(F.sans, 12, 2)}>{x}</Txt></View>
          ))}
          <View style={{ marginTop: 33 }}><SectionHead eyebrow="APPLICATION" title="What to prepare" /></View>
          <View style={{ borderTopWidth: 1, borderColor: t.line }}>
            {req.map((r) => (
              <View key={r.b} style={{ flexDirection: 'row', gap: 10, paddingVertical: 13, borderBottomWidth: 1, borderColor: t.line }}>
                <Icon name={r.i} /><View style={{ gap: 4, flex: 1 }}><Txt style={tx(F.sansB, 10)}>{r.b}</Txt><Txt style={{ ...tx(F.sans, 8), color: t.sec }}>{r.s}</Txt></View>
              </View>
            ))}
          </View>
          <Pressable style={{ borderWidth: 1, borderColor: t.line, borderRadius: 10, backgroundColor: t.surface, flexDirection: 'row', alignItems: 'center', gap: 10, padding: 13, marginVertical: 18 }}>
            <Icon name="image" />
            <View style={{ flex: 1, gap: 4 }}><Txt style={tx(F.sansB, 9)}>Salt / Water role brief.pdf</Txt><Txt style={{ ...tx(F.sans, 7), color: t.sec }}>PDF · 1.2 MB · supplied by organiser</Txt></View>
            <Icon name="arrow" size={20} />
          </Pressable>
          <Pressable onPress={() => navigate('organization')} style={{ flexDirection: 'row', alignItems: 'center', gap: 13, borderTopWidth: 1, borderColor: t.line, marginTop: 15, paddingTop: 20 }}>
            <View style={{ width: 50, height: 50, backgroundColor: t.ink, alignItems: 'center', justifyContent: 'center' }}><Txt style={{ ...tx(F.serif, 17), color: '#fff' }}>NL</Txt></View>
            <View style={{ flex: 1, gap: 3 }}>
              <Txt style={tx(F.mono, 7)}>POSTED BY</Txt><Txt style={tx(F.sansB, 11)}>Northlight Theatre Co.</Txt>
              <Txt style={{ ...tx(F.sans, 9), color: t.mute }}>Verified organisation · 14 productions</Txt>
            </View>
            <Icon name="arrow" size={20} />
          </Pressable>
        </View>
      </Screen>
      <StickyAction><PrimaryBtn label="Start application" onPress={() => navigate('apply')} /></StickyAction>
    </View>
  );
}
