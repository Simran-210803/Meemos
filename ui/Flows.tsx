import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Nav, opportunities, photos, professionals } from './data';
import { Hero } from './EventsOpps';
import { EmptyState } from './HomeDiscover';
import {
  Em, Eyebrow, Field, FieldLabel, H, Icon, IconBtn, Input, OutlineBtn, Pic, Pulse, PrimaryBtn, Progress, ResultMeta,
  Screen, Scrim, SectionHead, Select, Sheet, StickyAction, TopBar, Txt,
} from './kit';
import { F, tx, useTheme } from './theme';

/** Full-screen confirmation (burgundy). */
function Success({ eyebrow, title, body, cta, onCta }: { eyebrow: string; title: React.ReactNode; body: string; cta: string; onCta: () => void }) {
  const t = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: t.btn, justifyContent: 'center', padding: 35 }}>
      <StatusBar style="light" />
      <View style={{ alignItems: 'center' }}>
        <View style={{ width: 70, height: 70, borderRadius: 35, borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)', alignItems: 'center', justifyContent: 'center', marginBottom: 45 }}>
          <Icon name="check" size={32} color="#fff" />
        </View>
        <Eyebrow style={{ color: '#fff' }}>{eyebrow}</Eyebrow>
        <H size={48} lh={0.9} style={{ color: '#fff', marginVertical: 16, textAlign: 'center' }}>{title}</H>
        <Txt style={{ ...tx(F.serif, 16, 1.4), color: '#fff', textAlign: 'center', marginBottom: 40, opacity: 0.9 }}>{body}</Txt>
        <PrimaryBtn light style={{ alignSelf: 'stretch' }} label={cta} onPress={onCta} />
      </View>
    </View>
  );
}

function Tabs({ items, value, onChange, scroll }: { items: string[]; value: string; onChange: (v: string) => void; scroll?: boolean }) {
  const t = useTheme();
  const body = items.map((x) => (
    <Pressable key={x} onPress={() => onChange(x)} style={{ flex: scroll ? undefined : 1, width: scroll ? 100 : undefined, minHeight: 48, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 2, borderColor: value === x ? t.burgundy : 'transparent' }}>
      <Txt style={{ ...tx(value === x ? F.sansB : F.sans, 12), color: value === x ? t.burgundy : t.charcoal }}>{x}</Txt>
    </Pressable>
  ));
  return (
    <View style={{ borderBottomWidth: 1, borderColor: t.line, paddingHorizontal: 20 }}>
      {scroll ? <ScrollView horizontal showsHorizontalScrollIndicator={false}>{body}</ScrollView> : <View style={{ flexDirection: 'row' }}>{body}</View>}
    </View>
  );
}

const Avatar = ({ uri, size }: { uri: string; size: number }) => <Pic uri={uri} round style={{ width: size, height: size }} />;

/* ================================================================= CREATE */

export function Create({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [type, setType] = useState('Portfolio work');
  const [published, setPublished] = useState(false);
  const [adding, setAdding] = useState(false);
  const [contributors, setContributors] = useState<string[]>([]);
  const [title, setTitle] = useState('Notes on Falling');
  const [formError, setFormError] = useState('');
  const [draftSaved, setDraftSaved] = useState(false);
  const [discipline, setDiscipline] = useState('Film');
  const [credit, setCredit] = useState('Co-creator');

  const publish = () => {
    if (!title.trim()) return setFormError('Add a title before publishing.');
    if (type === 'New project' && contributors.length === 0) return setFormError('Invite at least one contributor or save this project as a draft.');
    setFormError(''); setPublished(true);
  };
  if (published)
    return (
      <Success
        eyebrow="PUBLISHED" title={<>{'Your work is\n'}<Em>in the world.</Em></>}
        body={type === 'Opportunity' ? 'Your call is live. You can now review and manage applicants.' : type === 'New project' ? '“Notes on Falling” is live with contributor credits pending confirmation.' : '“Notes on Falling” is now part of your Meemos portfolio.'}
        cta={type === 'Opportunity' ? 'Manage applicants' : type === 'New project' ? 'View project' : 'View profile'}
        onCta={() => navigate(type === 'Opportunity' ? 'applicants' : type === 'New project' ? 'project' : 'profile')}
      />
    );
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => navigate('profile')} title="Create" action={<Pressable onPress={() => setDraftSaved(true)} hitSlop={8}><Txt style={{ ...tx(F.sans, 12), textDecorationLine: 'underline' }}>{draftSaved ? 'Draft saved' : 'Save draft'}</Txt></Pressable>} />
      <Screen sticky>
        <View style={{ paddingTop: 25, paddingHorizontal: 20, paddingBottom: 25 }}>
          <Eyebrow>ADD TO YOUR PRACTICE</Eyebrow>
          <H size={45} lh={0.93} style={{ marginTop: 13, marginBottom: 27 }}>{'What are you\n'}<Em>making?</Em></H>
          <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderColor: t.line, marginBottom: 22 }}>
            {['Portfolio work', 'New project', 'Opportunity'].map((x) => (
              <Pressable key={x} onPress={() => setType(x)} style={{ flex: 1, paddingVertical: 12, paddingHorizontal: 4, alignItems: 'center', borderBottomWidth: 2, marginBottom: -1, borderColor: type === x ? t.burgundy : 'transparent' }}>
                <Txt style={{ ...tx(type === x ? F.sansB : F.sans, 12), color: type === x ? t.burgundy : t.charcoal }}>{x}</Txt>
              </Pressable>
            ))}
          </View>
          <Pressable style={{ height: 155, borderWidth: 1, borderStyle: 'dashed', borderColor: t.sec, alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 25 }}>
            <Icon name="image" size={30} /><Txt style={tx(F.sansB, 11)}>Add a cover image</Txt><Txt style={{ ...tx(F.sans, 8), color: t.sec }}>Portrait or landscape · up to 12MB</Txt>
          </Pressable>
          <View style={{ gap: 15, marginBottom: 20 }}>
            <Field label="Title" value={title} onChangeText={setTitle} accessibilityState={{ invalid: !!formError && !title }} />
            <FieldLabel label="Discipline"><Select value={discipline} onChange={setDiscipline} options={['Film', 'Theatre', 'Dance', 'Music']} /></FieldLabel>
            <Field label="Your role" defaultValue="Performer & co-creator" />
            {type === 'Opportunity' && (<><Field label="Compensation" defaultValue="£760 / week" /><Field label="Application deadline (YYYY-MM-DD)" defaultValue="2026-05-31" /></>)}
            {type === 'New project' && (<><Field label="Project start (YYYY-MM-DD)" defaultValue="2026-06-12" /><Field label="Expected completion (YYYY-MM-DD)" defaultValue="2026-08-28" /></>)}
            <Field label="About" rows={4} defaultValue="A movement-led short film about the moment before impact." />
          </View>
          <Pressable onPress={() => setAdding(!adding)} style={{ borderTopWidth: 1, borderBottomWidth: 1, borderColor: t.line, paddingVertical: 17, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Icon name="users" />
            <View style={{ flex: 1, gap: 4 }}>
              <Txt style={tx(F.sansB, 11)}>{type === 'Opportunity' ? 'Hiring team' : 'Invite contributors'}</Txt>
              <Txt style={{ ...tx(F.sans, 8), color: t.sec }}>{contributors.length ? `${contributors.length} added · credits require confirmation` : 'Credit collaborators and let them confirm'}</Txt>
            </View>
            <Icon name="plus" />
          </Pressable>
          {adding && (
            <View style={{ marginTop: 14, paddingVertical: 18, paddingHorizontal: 14, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line }}>
              <Eyebrow style={{ marginBottom: 12 }}>ADD PEOPLE & ASSIGN CREDIT</Eyebrow>
              {professionals.map((p) => {
                const on = contributors.includes(p.name);
                return (
                  <Pressable key={p.name} onPress={() => setContributors(on ? contributors.filter((x) => x !== p.name) : [...contributors, p.name])} style={{ borderTopWidth: 1, borderColor: t.line, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <Avatar uri={p.image} size={42} />
                    <View style={{ flex: 1, gap: 3 }}><Txt style={tx(F.sansB, 10)}>{p.name}</Txt><Txt style={{ ...tx(F.sans, 8), color: t.sec }}>{p.role}</Txt></View>
                    <View style={{ width: 25, height: 25, borderRadius: 13, borderWidth: 1, borderColor: on ? t.btn : t.line, backgroundColor: on ? t.btn : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon name={on ? 'check' : 'plus'} size={15} color={on ? '#fff' : t.charcoal} />
                    </View>
                  </Pressable>
                );
              })}
              {contributors.length > 0 && <FieldLabel label="Contribution credit" style={{ marginTop: 15 }}><Select value={credit} onChange={setCredit} options={['Co-creator', 'Director', 'Performer', 'Director of Photography']} /></FieldLabel>}
            </View>
          )}
          {formError ? <Txt accessibilityRole="alert" style={{ ...tx(F.sans, 12, 1.5), color: t.error, padding: 12, borderWidth: 1, borderColor: t.error, borderRadius: 9, marginTop: 16 }}>{formError}</Txt> : null}
        </View>
      </Screen>
      <StickyAction><PrimaryBtn label="Publish to profile" onPress={publish} /></StickyAction>
    </View>
  );
}

/* ================================================================ ACTIVITY */

export function Activity({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [tab, setTab] = useState('Activity');
  const [q, setQ] = useState('');
  const items = [
    { icon: 'briefcase' as const, title: 'Application moved to shortlist', body: 'Northlight Theatre Co. · Lead performer', time: '12 MIN' },
    { icon: 'users' as const, title: 'Credit confirmation requested', body: 'Luca added you to Notes on Falling as Co-creator', time: '2 HRS' },
    { icon: 'user' as const, title: 'Amara wants to connect', body: '“I’d love to talk about your movement practice.”', time: 'YESTERDAY' },
    { icon: 'calendar' as const, title: 'Tanz im August programme released', body: 'Three saved artists are presenting work.', time: 'MON' },
  ];
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => navigate('home')} title="Activity" action={<Txt style={{ ...tx(F.sans, 12), textDecorationLine: 'underline' }}>Mark all read</Txt>} />
      <Tabs items={['Activity', 'Messages']} value={tab} onChange={setTab} />
      <Screen>
        <View style={{ paddingTop: 22, paddingHorizontal: 20, paddingBottom: 45 }}>
          {tab === 'Messages' && (
            <View style={{ minHeight: 52, paddingHorizontal: 13, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, borderRadius: 9, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <Icon name="search" /><TextInput accessibilityLabel="Search conversations" value={q} onChangeText={setQ} placeholder="Search conversations" placeholderTextColor={t.sec} style={{ flex: 1, ...tx(F.sans, 12), color: t.charcoal, paddingVertical: 12 }} />
            </View>
          )}
          <ResultMeta left={tab === 'Activity' ? 'THIS WEEK' : 'CONVERSATIONS'} right="3 unread" />
          {tab === 'Activity'
            ? items.map((it, i) => (
                <Pressable key={it.title} onPress={() => navigate(i === 0 ? 'applications' : i === 1 ? 'project' : 'professional')} style={{ borderTopWidth: 1, borderColor: t.line, paddingVertical: 17, flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
                  <View style={{ width: 42, height: 42, borderWidth: 1, borderColor: t.line, alignItems: 'center', justifyContent: 'center' }}><Icon name={it.icon} /></View>
                  <View style={{ flex: 1, gap: 5 }}>
                    <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy }}>{it.time}</Txt>
                    <Txt style={tx(F.sansB, 11)}>{it.title}</Txt>
                    <Txt style={{ ...tx(F.sans, 9, 1.45), color: t.mute }}>{it.body}</Txt>
                  </View>
                  {i < 3 && <View accessibilityLabel="Unread" style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: t.burgundy, marginTop: 8 }} />}
                </Pressable>
              ))
            : professionals.filter((p) => p.name.toLowerCase().includes(q.toLowerCase())).map((p, i) => (
                <Pressable key={p.name} onPress={() => navigate('chat')} style={{ borderTopWidth: 1, borderColor: t.line, paddingVertical: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <Avatar uri={p.image} size={52} />
                  <View style={{ flex: 1, gap: 5 }}>
                    <Txt style={tx(F.sansB, 11)}>{p.name}</Txt>
                    <Txt style={{ ...tx(F.sans, 8), color: t.mute }}>{i === 0 ? 'Would Thursday afternoon work for a call?' : 'Thank you for sharing the treatment.'}</Txt>
                  </View>
                  <Txt style={{ ...tx(F.sans, 8), color: t.mute }}>{i + 1}d</Txt>
                </Pressable>
              ))}
        </View>
      </Screen>
    </View>
  );
}

/* =================================================================== SAVED */

export function Saved({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [tab, setTab] = useState('People');
  const editorial = (uri: string, span: string, h: string, p: string, to: 'event' | 'project') => (
    <Pressable onPress={() => navigate(to)} style={{ height: 440, backgroundColor: '#2c2025' }}>
      <Pic uri={uri} style={{ flex: 1 }} />
      <Scrim start={0.3} from={0} to={0.88} />
      <View style={{ position: 'absolute', bottom: 20, left: 20, right: 20 }}>
        <Txt style={{ ...tx(F.monoM, 8), color: '#fff' }}>{span}</Txt>
        <H size={38} family={F.serif} style={{ color: '#fff', marginVertical: 8 }}>{h}</H>
        <Txt style={{ ...tx(F.sans, 9), color: '#fff' }}>{p}</Txt>
      </View>
    </Pressable>
  );
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => navigate('settings')} title="Saved" />
      <Tabs scroll items={['People', 'Projects', 'Events', 'Openings']} value={tab} onChange={setTab} />
      <Screen>
        <View style={{ paddingTop: 22, paddingHorizontal: 20, paddingBottom: 45 }}>
          <ResultMeta left={`SAVED ${tab.toUpperCase()}`} right="Private to you" />
          {tab === 'People' ? professionals.slice(0, 2).map((p) => (
            <Pressable key={p.name} onPress={() => navigate('professional')} style={{ paddingVertical: 15, borderTopWidth: 1, borderColor: t.line, flexDirection: 'row', alignItems: 'center', gap: 13 }}>
              <Pic uri={p.image} radius={11} style={{ width: 92, height: 116 }} />
              <View style={{ flex: 1 }}>
                <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy }}>{p.city.toUpperCase()}</Txt>
                <H size={22} family={F.serif} style={{ marginTop: 6, marginBottom: 2 }}>{p.name}</H>
                <Txt style={{ ...tx(F.sans, 10), color: t.mute }}>{p.role}</Txt>
              </View>
              <Icon name="bookmark" filled color={t.burgundy} />
            </Pressable>
          )) : tab === 'Events' ? editorial(photos.stage, '08–26 AUG · BERLIN', 'Tanz im August', 'International festival for contemporary dance', 'event')
            : tab === 'Projects' ? editorial(photos.production, 'SHORT FILM · 2025', 'Notes on Falling', 'Six collaborators · four confirmed credits', 'project')
            : opportunities.slice(0, 2).map((o) => (
              <Pressable key={o.title} onPress={() => navigate('opportunity')} style={{ paddingVertical: 19, borderTopWidth: 1, borderColor: t.line, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Icon name="briefcase" />
                <View style={{ flex: 1 }}>
                  <Txt style={{ ...tx(F.monoM, 8, undefined, 0.06), textTransform: 'uppercase' }}>{o.org}</Txt>
                  <Txt style={{ ...tx(F.sansB, 16, undefined, -0.04), marginVertical: 6 }}>{o.title}</Txt>
                  <Txt style={{ ...tx(F.sans, 10), color: t.mute }}>{o.meta}</Txt>
                </View>
                <Icon name="arrow" />
              </Pressable>
            ))}
        </View>
      </Screen>
    </View>
  );
}

/* ============================================================ APPLICATIONS */

export function Applications({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [tab, setTab] = useState('Active');
  const apps = [
    { title: 'Lead performer — Salt / Water', org: 'Northlight Theatre Co.', status: 'SHORTLISTED', date: 'Updated today' },
    { title: 'Movement artist — Lineage', org: 'Arbor Dance', status: 'IN REVIEW', date: 'Applied 22 May' },
    { title: 'Voice artist — Field Notes', org: 'Stillwater Audio', status: 'SUBMITTED', date: 'Applied 18 May' },
  ];
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => navigate('opportunities')} title="My applications" />
      <Tabs items={['Active', 'Archived']} value={tab} onChange={setTab} />
      <Screen>
        <View style={{ paddingTop: 22, paddingHorizontal: 20, paddingBottom: 45 }}>
          <ResultMeta left={tab === 'Active' ? '3 APPLICATIONS IN MOTION' : 'PAST APPLICATIONS'} right="Last 90 days" />
          {tab === 'Active' ? apps.map((a, i) => (
            <Pressable key={a.title} onPress={() => navigate('opportunity')} style={{ borderTopWidth: 1, borderColor: t.line, paddingVertical: 20 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ paddingVertical: 5, paddingHorizontal: 7, backgroundColor: i === 0 ? (t.isDark ? 'rgba(117,183,168,0.16)' : '#DCEBE3') : (t.isDark ? 'rgba(230,181,102,0.16)' : '#F1E3C8') }}>
                  <Txt style={{ ...tx(F.monoM, 7), color: i === 0 ? t.success : t.warn }}>{a.status}</Txt>
                </View>
                <Txt style={{ ...tx(F.mono, 8), color: t.mute }}>{a.date}</Txt>
              </View>
              <H size={23} family={F.serif} style={{ marginTop: 16, marginBottom: 4 }}>{a.title}</H>
              <Txt style={{ ...tx(F.sans, 9), color: t.mute }}>{a.org}</Txt>
              <View style={{ flexDirection: 'row', marginTop: 18 }}>
                {['Submitted', 'In review', 'Shortlist'].map((s, j) => {
                  const done = j === 0 || (j === 1 && i < 2) || (j === 2 && i === 0);
                  return (
                    <View key={s} style={{ flex: 1, borderTopWidth: 2, borderColor: done ? t.burgundy : t.line, paddingTop: 7 }}>
                      <Txt style={{ ...tx(F.mono, 7), color: done ? t.charcoal : t.sec }}>{s}</Txt>
                    </View>
                  );
                })}
              </View>
            </Pressable>
          )) : <EmptyState onClear={() => setTab('Active')} />}
        </View>
      </Screen>
    </View>
  );
}

/* ================================================================= PROJECT */

export function ProjectDetail({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const { height } = useWindowDimensions();
  const [confirmed, setConfirmed] = useState(false);
  const roles = ['Director', 'Director of Photography', 'Movement Director'];
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <Screen contentStyle={{ paddingBottom: 80 }}>
        <Hero uri={photos.production} onBack={() => navigate('profile')} height={Math.max(490, height * 0.62)} topShade={false}>
          <View style={{ position: 'absolute', left: 20, bottom: 25 }}>
            <Txt style={{ ...tx(F.monoM, 8), color: '#fff' }}>SHORT FILM · IN POST-PRODUCTION</Txt>
            <H size={52} lh={0.86} style={{ color: '#fff', marginTop: 11 }}>{'Notes on\n'}<Em>Falling.</Em></H>
          </View>
        </Hero>
        <View style={{ paddingTop: 30, paddingHorizontal: 20, paddingBottom: 40 }}>
          <Txt style={{ ...tx(F.serif, 20, 1.42), marginBottom: 0 }}>A movement-led short film about gravity, memory and the moment before impact.</Txt>
          <View style={{ flexDirection: 'row', marginVertical: 30, borderTopWidth: 1, borderBottomWidth: 1, borderColor: t.line }}>
            {[['YEAR', '2025'], ['LOCATION', 'London'], ['RUNTIME', '14 min']].map(([k, v], i) => (
              <View key={k} style={{ flex: 1, gap: 6, paddingVertical: 15, paddingHorizontal: 8, borderRightWidth: i < 2 ? 1 : 0, borderColor: t.line }}>
                <Txt style={tx(F.monoM, 7)}>{k}</Txt><Txt style={tx(F.sansB, 10)}>{v}</Txt>
              </View>
            ))}
          </View>
          <SectionHead eyebrow="THE WORK" title="Background" />
          <Txt style={{ ...tx(F.serif, 16, 1.65), color: t.isDark ? '#c5b9b0' : '#514a4d', marginBottom: 33 }}>Developed through a week of movement research, the film brings performers and a handheld camera into one continuous choreography.</Txt>
          <SectionHead eyebrow="CONTRIBUTORS" title="People & credits" action="Manage" />
          {professionals.map((p, i) => (
            <View key={p.name} style={{ borderTopWidth: 1, borderColor: t.line, paddingVertical: 11, flexDirection: 'row', alignItems: 'center', gap: 11 }}>
              <Avatar uri={p.image} size={46} />
              <View style={{ flex: 1, gap: 3 }}><Txt style={tx(F.sansB, 10)}>{p.name}</Txt><Txt style={{ ...tx(F.sans, 8), color: t.sec }}>{roles[i]}</Txt></View>
              <Txt style={{ ...tx(F.monoM, 7), color: t.success }}>{i === 2 && !confirmed ? 'PENDING' : 'CONFIRMED'}</Txt>
            </View>
          ))}
          {!confirmed && (
            <View style={{ flexDirection: 'row', gap: 10, backgroundColor: t.slate, padding: 16, marginTop: 22, borderRadius: 14, alignItems: 'center' }}>
              <Icon name="users" color="#fff" size={22} />
              <View style={{ flex: 1 }}>
                <Txt style={{ ...tx(F.sansB, 10), color: '#fff' }}>Credit awaiting your confirmation</Txt>
                <Txt style={{ ...tx(F.sans, 8, 1.5), color: 'rgba(255,255,255,0.8)', marginTop: 5 }}>Nadia assigned you as Movement Co-creator. Confirm only if this is accurate.</Txt>
              </View>
              <Pressable onPress={() => setConfirmed(true)} style={{ borderWidth: 1, borderColor: 'rgba(255,255,255,0.6)', paddingVertical: 8, paddingHorizontal: 10 }}><Txt style={{ ...tx(F.sansSB, 9), color: '#fff' }}>Review</Txt></Pressable>
            </View>
          )}
        </View>
      </Screen>
    </View>
  );
}

/* =============================================================== APPLICANTS */

export function Applicants({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [status, setStatus] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(true);
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => navigate('profile')} title="Manage applicants" action={<Pressable onPress={() => setOpen(!open)} hitSlop={8}><Txt style={{ ...tx(F.sansSB, 12), textDecorationLine: 'underline' }}>{open ? 'Close listing' : 'Reopen'}</Txt></Pressable>} />
      <Screen>
        <View style={{ paddingTop: 32, paddingHorizontal: 20, paddingBottom: 12 }}>
          <Eyebrow>LEAD PERFORMER · SALT / WATER</Eyebrow>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10, marginBottom: 18 }}>
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: open ? t.success : t.sec }} />
            <Txt style={{ ...tx(F.monoM, 7), color: open ? t.success : t.sec }}>{open ? 'LIVE · ACCEPTING APPLICATIONS' : 'CLOSED · HIDDEN FROM SEARCH'}</Txt>
          </View>
          <H size={45} lh={0.9} style={{ marginBottom: 28 }}>{'18 people\n'}<Em>in the room.</Em></H>
          <View style={{ flexDirection: 'row', borderTopWidth: 1, borderBottomWidth: 1, borderColor: t.line }}>
            {[['18', 'All'], ['06', 'Shortlist'], ['02', 'Invited']].map(([n, l]) => (
              <View key={l} style={{ flex: 1, padding: 13, gap: 3, borderRightWidth: 1, borderColor: t.line }}>
                <Txt style={tx(F.serif, 21)}>{n}</Txt><Txt style={tx(F.sans, 8)}>{l}</Txt>
              </View>
            ))}
          </View>
        </View>
        <View style={{ paddingHorizontal: 20, paddingBottom: 45 }}>
          {professionals.map((p) => (
            <View key={p.name} style={{ flexDirection: 'row', gap: 14, paddingVertical: 15, borderTopWidth: 1, borderColor: t.line }}>
              <Pressable onPress={() => navigate('professional')}><Pic uri={p.image} radius={11} style={{ width: 115, height: 160 }} /></Pressable>
              <View style={{ flex: 1 }}>
                <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy }}>92% ROLE MATCH</Txt>
                <H size={21} family={F.serif} style={{ marginTop: 9, marginBottom: 4 }}>{p.name}</H>
                <Txt style={{ ...tx(F.sans, 8), color: t.mute }}>{`${p.role} · ${p.city}`}</Txt>
                <Txt style={{ ...tx(F.sans, 8), color: t.mute }}>Devising · Movement · Screen</Txt>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 13 }}>
                  <Pressable onPress={() => setStatus((s) => ({ ...s, [p.name]: 'Shortlisted' }))} style={{ flexGrow: 1, flexBasis: '45%', minHeight: 34, backgroundColor: t.btn, borderRadius: 7, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Txt style={{ ...tx(F.sans, 12), color: '#fff' }}>{status[p.name] === 'Shortlisted' ? 'Shortlisted' : 'Shortlist'}</Txt>
                    <Icon name={status[p.name] === 'Shortlisted' ? 'check' : 'plus'} size={14} color="#fff" />
                  </Pressable>
                  <Pressable onPress={() => navigate('activity')} style={{ flexGrow: 1, flexBasis: '45%', minHeight: 34, backgroundColor: t.btn, borderRadius: 7, paddingHorizontal: 10, justifyContent: 'center' }}>
                    <Txt style={{ ...tx(F.sans, 12), color: '#fff' }}>Contact</Txt>
                  </Pressable>
                  <Pressable onPress={() => setStatus((s) => ({ ...s, [p.name]: 'Not selected' }))} style={{ width: '100%', minHeight: 34, borderWidth: 1, borderColor: t.line, borderRadius: 7, alignItems: 'center', justifyContent: 'center' }}>
                    <Txt style={{ ...tx(F.sans, 12), color: t.burgundy }}>Reject</Txt>
                  </Pressable>
                </View>
                {status[p.name] ? <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy, marginTop: 8 }}>{status[p.name]}</Txt> : null}
              </View>
            </View>
          ))}
        </View>
      </Screen>
    </View>
  );
}

/* ================================================================== APPLY */

export function ApplyFlow({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [step, setStep] = useState(0);
  const [work, setWork] = useState<string[]>(['Notes on Falling']);
  const [note, setNote] = useState('');
  const [doc, setDoc] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');
  const advance = () => {
    if (step === 0 && work.length === 0) return setError('Select at least one relevant portfolio item.');
    if (step === 1 && note.trim().length < 30) return setError('Add a supporting note of at least 30 characters.');
    if (step === 2 && !agreed) return setError('Confirm the application is accurate before submitting.');
    setError(''); setStep(step + 1);
  };
  if (step === 3)
    return <Success eyebrow="APPLICATION SUBMITTED" title={<>{'Your work is\n'}<Em>with Northlight.</Em></>} body="Confirmation MIM-2841 was sent to your email. Track every update from My applications." cta="Track application" onCta={() => navigate('applications')} />;
  const works = [
    { name: 'Notes on Falling', image: photos.production, meta: 'Short film · Performer' },
    { name: 'Still / Moving', image: photos.hero, meta: 'Live work · Co-creator' },
    { name: 'After the Rain', image: photos.theatre, meta: 'Theatre · Ensemble' },
  ];
  const intro = { ...tx(F.sans, 12, 1.6), color: t.sec, marginBottom: 24 } as const;
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => (step ? setStep(step - 1) : navigate('opportunity'))} title="Apply" action={<Txt style={tx(F.monoM, 8)}>{`0${step + 1} / 03`}</Txt>} />
      <Progress pct={((step + 1) / 3) * 100} />
      <Screen sticky>
        <View style={{ paddingTop: 34, paddingHorizontal: 20, paddingBottom: 34 }}>
          <Eyebrow>SALT / WATER · LEAD PERFORMER</Eyebrow>
          {step === 0 && (
            <>
              <H size={44} lh={0.92} style={{ marginTop: 14, marginBottom: 18 }}>{'Select your\n'}<Em>best work.</Em></H>
              <Txt style={intro}>Choose up to three relevant portfolio items. Your profile and confirmed credits are included automatically.</Txt>
              <View style={{ padding: 14, borderRadius: 10, backgroundColor: t.surface2, flexDirection: 'row', gap: 10, marginBottom: 15 }}>
                <Icon name="check" size={22} />
                <View style={{ gap: 4, flex: 1 }}><Txt style={tx(F.sansB, 10)}>Meemos professional profile</Txt><Txt style={{ ...tx(F.sans, 8), color: t.sec }}>Biography, experience and 8 verified credits</Txt></View>
              </View>
              <View style={{ gap: 8 }}>
                {works.map((w) => {
                  const on = work.includes(w.name);
                  return (
                    <Pressable key={w.name} onPress={() => setWork((a) => (a.includes(w.name) ? a.filter((x) => x !== w.name) : a.length < 3 ? [...a, w.name] : a))}
                      style={{ flexDirection: 'row', alignItems: 'center', gap: 11, borderWidth: 1, borderColor: on ? t.burgundy : t.line, borderRadius: 11, backgroundColor: t.surface, padding: 7 }}>
                      <Pic uri={w.image} radius={7} style={{ width: 82, height: 70 }} />
                      <View style={{ flex: 1, gap: 4 }}><Txt style={tx(F.sansB, 10)}>{w.name}</Txt><Txt style={{ ...tx(F.sans, 8), color: t.sec }}>{w.meta}</Txt></View>
                      <View style={{ width: 23, height: 23, borderRadius: 12, backgroundColor: on ? t.btn : 'transparent', borderWidth: on ? 0 : 1, borderColor: t.line, alignItems: 'center', justifyContent: 'center' }}>{on && <Icon name="check" size={15} color="#fff" />}</View>
                    </Pressable>
                  );
                })}
              </View>
            </>
          )}
          {step === 1 && (
            <>
              <H size={44} lh={0.92} style={{ marginTop: 14, marginBottom: 18 }}>{'Make the\n'}<Em>connection.</Em></H>
              <Txt style={intro}>Explain why this work and your practice meet. Keep it specific and truthful.</Txt>
              <FieldLabel label="Supporting note">
                <Input rows={8} maxLength={500} value={note} onChangeText={setNote} placeholder="I’m drawn to the project’s use of movement and live sound because…" />
                <Txt style={{ ...tx(F.sans, 8), color: t.sec, alignSelf: 'flex-end' }}>{note.length} / 500 characters</Txt>
              </FieldLabel>
              <Pressable onPress={() => setDoc(!doc)} style={{ borderWidth: 1, borderStyle: doc ? 'solid' : 'dashed', borderColor: doc ? t.burgundy : t.sec, borderRadius: 10, padding: 15, flexDirection: 'row', gap: 10, marginVertical: 18 }}>
                <Icon name={doc ? 'check' : 'plus'} />
                <View style={{ gap: 4, flex: 1 }}>
                  <Txt style={tx(F.sansB, 10)}>{doc ? 'Supporting material added' : 'Add supporting document'}</Txt>
                  <Txt style={{ ...tx(F.sans, 8), color: t.sec }}>{doc ? 'movement-reel-notes.pdf · 640 KB' : 'Optional · PDF, DOC or DOCX · 10 MB max'}</Txt>
                </View>
              </Pressable>
              <View style={{ flexDirection: 'row', gap: 9, padding: 13, borderRadius: 10, backgroundColor: t.slate }}>
                <Icon name="sparkle" color="#fff" size={20} />
                <Txt style={{ ...tx(F.sans, 8, 1.5), color: '#fff', flex: 1 }}>Writing assistance is optional. Meemos will never add experience or credits you did not provide.</Txt>
              </View>
            </>
          )}
          {step === 2 && (
            <>
              <H size={44} lh={0.92} style={{ marginTop: 14, marginBottom: 18 }}>{'Review before\n'}<Em>sending.</Em></H>
              <Txt style={intro}>Northlight Theatre Co. will receive only the information shown here.</Txt>
              {[['PROFILE', 'Amélie Laurent', 'Actor · Movement artist · Writer'], ['SELECTED WORK', work.join(' · '), `${work.length} portfolio item${work.length > 1 ? 's' : ''}`], ['SUPPORTING NOTE', '', note]].map(([k, b, p]) => (
                <View key={k} style={{ paddingVertical: 15, borderTopWidth: 1, borderColor: t.line, gap: 6 }}>
                  <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy }}>{k}</Txt>
                  {b ? <Txt style={tx(F.sansB, 11)}>{b}</Txt> : null}
                  <Txt style={{ ...tx(F.sans, 9, 1.5), color: t.sec }}>{p}</Txt>
                </View>
              ))}
              <Pressable onPress={() => setAgreed(!agreed)} style={{ flexDirection: 'row', gap: 10, padding: 15, borderRadius: 10, backgroundColor: t.surface2 }}>
                <View style={{ width: 18, height: 18, borderRadius: 4, borderWidth: 1, borderColor: t.btn, backgroundColor: agreed ? t.btn : 'transparent', alignItems: 'center', justifyContent: 'center' }}>{agreed && <Icon name="check" size={12} color="#fff" />}</View>
                <Txt style={{ ...tx(F.sans, 9, 1.5), flex: 1 }}>I confirm this application is accurate and represents my own experience.</Txt>
              </Pressable>
            </>
          )}
          {error ? <Txt accessibilityRole="alert" style={{ ...tx(F.sans, 12, 1.5), color: t.error, padding: 12, borderWidth: 1, borderColor: t.error, borderRadius: 9, marginTop: 16 }}>{error}</Txt> : null}
        </View>
      </Screen>
      <StickyAction><PrimaryBtn label={step === 2 ? 'Submit application' : 'Continue'} onPress={advance} /></StickyAction>
    </View>
  );
}

/* ================================================================= NETWORK */

export function Network({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [tab, setTab] = useState('Requests');
  const [accepted, setAccepted] = useState<string[]>([]);
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => navigate('profile')} title="Network" action={<IconBtn name="search" label="Search" onPress={() => navigate('discover')} />} />
      <Tabs items={['Requests', 'Connections', 'Invitations']} value={tab} onChange={setTab} />
      <Screen>
        <View style={{ paddingTop: 22, paddingHorizontal: 20, paddingBottom: 45 }}>
          <ResultMeta left={tab.toUpperCase()} right={tab === 'Requests' ? '2 new' : '36 people'} />
          {professionals.map((p) => (
            <View key={p.name} style={{ flexDirection: 'row', gap: 13, paddingVertical: 14, borderTopWidth: 1, borderColor: t.line }}>
              <Pressable onPress={() => navigate('professional')}><Pic uri={p.image} radius={10} style={{ width: 100, height: 126 }} /></Pressable>
              <View style={{ flex: 1 }}>
                <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy }}>{`${p.match} PRACTICE MATCH`}</Txt>
                <H size={21} family={F.serif} style={{ marginTop: 7, marginBottom: 3 }}>{p.name}</H>
                <Txt style={{ ...tx(F.sans, 8), color: t.sec }}>{`${p.role} · ${p.city}`}</Txt>
                <View style={{ flexDirection: 'row', gap: 6, marginTop: 15 }}>
                  {tab === 'Requests' ? (
                    <>
                      <Pressable onPress={() => setAccepted([...accepted, p.name])} style={{ minHeight: 33, paddingHorizontal: 11, borderRadius: 7, backgroundColor: t.btn, justifyContent: 'center' }}><Txt style={{ ...tx(F.sans, 12), color: '#fff' }}>{accepted.includes(p.name) ? 'Connected' : 'Accept'}</Txt></Pressable>
                      <Pressable style={{ minHeight: 33, paddingHorizontal: 11, borderRadius: 7, borderWidth: 1, borderColor: t.line, backgroundColor: t.surface, justifyContent: 'center' }}><Txt style={tx(F.sans, 12)}>Decline</Txt></Pressable>
                    </>
                  ) : (
                    <Pressable onPress={() => navigate('chat')} style={{ minHeight: 33, paddingHorizontal: 11, borderRadius: 7, backgroundColor: t.btn, justifyContent: 'center' }}><Txt style={{ ...tx(F.sans, 12), color: '#fff' }}>Message</Txt></Pressable>
                  )}
                </View>
              </View>
            </View>
          ))}
        </View>
      </Screen>
    </View>
  );
}

/* ==================================================================== CHAT */

export function Chat({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const ins = useSafeAreaInsets();
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([
    { mine: false, text: 'Hi Amélie — I loved the movement language in Notes on Falling.', time: '10:14' },
    { mine: true, text: 'Thank you. We built it through a week of camera and movement research.', time: '10:21' },
    { mine: false, text: 'Would Thursday afternoon work for a call about our new stage project?', time: '11:03' },
  ]);
  const send = () => {
    if (!draft.trim()) return;
    setMessages([...messages, { mine: true, text: draft.trim(), time: 'Now' }]);
    setDraft('');
  };
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: t.ivory }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <TopBar onBack={() => navigate('activity')} title="Amara Okafor" action={<IconBtn name="user" label="View profile" onPress={() => navigate('professional')} />} />
      <View style={{ paddingVertical: 10, paddingHorizontal: 20, backgroundColor: t.surface2, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Txt style={tx(F.monoM, 7)}>ABOUT</Txt>
        <Pressable onPress={() => navigate('project')} style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
          <Txt style={tx(F.sans, 12)}>Untitled stage project · View brief</Txt><Icon name="arrow" size={15} />
        </Pressable>
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingVertical: 25, paddingHorizontal: 18, gap: 13 }} keyboardShouldPersistTaps="handled">
        <Txt style={{ ...tx(F.monoM, 7), color: t.sec, alignSelf: 'center' }}>TODAY</Txt>
        {messages.map((m, i) => (
          <View key={`${m.time}${i}`} style={{ maxWidth: '78%', alignSelf: m.mine ? 'flex-end' : 'flex-start' }}>
            <View style={{ padding: 12, backgroundColor: m.mine ? t.btn : t.surface2, borderRadius: 12, borderTopLeftRadius: m.mine ? 12 : 4, borderTopRightRadius: m.mine ? 4 : 12, marginBottom: 4 }}>
              <Txt style={{ ...tx(F.sans, 14, 1.5), color: m.mine ? '#fff' : t.charcoal }}>{m.text}</Txt>
            </View>
            <Txt style={{ ...tx(F.mono, 7), color: t.sec, textAlign: 'right' }}>{m.time}</Txt>
          </View>
        ))}
      </ScrollView>
      <View style={{ paddingTop: 10, paddingHorizontal: 14, paddingBottom: Math.max(10, ins.bottom), flexDirection: 'row', gap: 7, backgroundColor: t.surface, borderTopWidth: 1, borderColor: t.line }}>
        <Pressable accessibilityLabel="Add attachment" style={{ width: 38, minHeight: 42, borderWidth: 1, borderColor: t.line, borderRadius: 10, backgroundColor: t.ivory, alignItems: 'center', justifyContent: 'center' }}><Icon name="plus" /></Pressable>
        <TextInput accessibilityLabel="Message" value={draft} onChangeText={setDraft} onSubmitEditing={send} placeholder="Write a message…" placeholderTextColor={t.sec}
          style={{ flex: 1, minHeight: 42, paddingHorizontal: 12, borderWidth: 1, borderColor: t.line, borderRadius: 10, backgroundColor: t.ivory, ...tx(F.sans, 14), color: t.charcoal }} />
        <Pressable accessibilityLabel="Send message" onPress={send} style={{ width: 40, minHeight: 42, borderRadius: 10, backgroundColor: t.btn, alignItems: 'center', justifyContent: 'center' }}><Icon name="arrow" color="#fff" /></Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

/* =============================================================== COMMUNITY */

export function Community({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [composer, setComposer] = useState(false);
  const [text, setText] = useState('');
  const [published, setPublished] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const posts = [
    { author: 'Amara Okafor', role: 'Director · Playwright', text: 'Three days into rehearsals for The Things We Carry. Today we worked without text and found the centre of the final scene.', image: photos.rehearsal, time: '2 HOURS AGO' },
    { author: 'Luca Ferri', role: 'Cinematographer', text: 'Testing the last rolls of 35mm for a quiet new film about work, weather and the northern coast.', image: photos.production, time: 'YESTERDAY' },
  ];
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => navigate('home')} title="Community" action={<IconBtn name="plus" label="New update" onPress={() => setComposer(true)} />} />
      <Screen>
        <View style={{ paddingTop: 30, paddingHorizontal: 20, paddingBottom: 20 }}>
          <Eyebrow>FROM THE Meemos COMMUNITY</Eyebrow>
          <H size={46} lh={0.9} style={{ marginTop: 13, marginBottom: 15 }}>{'Work in\n'}<Em>progress.</Em></H>
          <Txt style={{ ...tx(F.sans, 12, 1.6), color: t.sec, maxWidth: 350 }}>Notes, questions and discoveries from creative practice—not a popularity feed.</Txt>
        </View>
        {published && (
          <View style={{ marginHorizontal: 20, marginBottom: 14, padding: 12, borderRadius: 9, backgroundColor: t.isDark ? 'rgba(117,183,168,0.14)' : '#E3F0EA', flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            <Icon name="check" size={16} color={t.success} /><Txt style={{ ...tx(F.sans, 12), color: t.success }}>Your update is live in the community.</Txt>
          </View>
        )}
        <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
          {posts.map((p, i) => {
            const on = saved.includes(p.author);
            return (
              <View key={p.author} style={{ paddingTop: 18, paddingBottom: 24, borderTopWidth: 1, borderColor: t.line }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <Avatar uri={i ? photos.film : photos.director} size={42} />
                  <View style={{ gap: 3, flex: 1 }}>
                    <Pressable onPress={() => navigate('professional')}><Txt style={tx(F.sansB, 12)}>{p.author}</Txt></Pressable>
                    <Txt style={{ ...tx(F.mono, 7), color: t.sec }}>{`${p.role} · ${p.time}`}</Txt>
                  </View>
                </View>
                <Txt style={{ ...tx(F.serif, 16, 1.45), marginVertical: 17 }}>{p.text}</Txt>
                <Pressable onPress={() => navigate('project')} style={{ height: 390 }}><Pic uri={p.image} radius={12} style={{ flex: 1 }} /></Pressable>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 12 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}><Icon name="users" size={16} /><Txt style={tx(F.sans, 12)}>{i ? 8 : 14} responses</Txt></View>
                  <Pressable onPress={() => setSaved(on ? saved.filter((x) => x !== p.author) : [...saved, p.author])} style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                    <Icon name={on ? 'check' : 'bookmark'} size={16} color={on ? t.burgundy : t.charcoal} /><Txt style={{ ...tx(F.sans, 12), color: on ? t.burgundy : t.charcoal }}>{on ? 'Saved' : 'Save'}</Txt>
                  </Pressable>
                </View>
              </View>
            );
          })}
        </View>
      </Screen>
      <Sheet visible={composer} onClose={() => setComposer(false)}>
        <View style={{ padding: 20 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 15, borderBottomWidth: 1, borderColor: t.line }}>
            <Pressable onPress={() => setComposer(false)} hitSlop={8}><Txt style={{ ...tx(F.sans, 12), color: t.burgundy }}>Cancel</Txt></Pressable>
            <Txt style={tx(F.sansB, 12)}>New update</Txt>
            <Pressable hitSlop={8} onPress={() => { if (text.trim()) { setPublished(true); setComposer(false); setText(''); } }}><Txt style={{ ...tx(F.sansSB, 12), color: t.burgundy }}>Publish</Txt></Pressable>
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
            <Avatar uri={photos.portrait} size={40} />
            <TextInput autoFocus multiline value={text} onChangeText={setText} placeholder="Share a process note, a question or new work…" placeholderTextColor={t.sec}
              style={{ flex: 1, minHeight: 150, textAlignVertical: 'top', ...tx(F.serif, 17, 1.5), color: t.charcoal }} />
          </View>
          <Pressable style={{ minHeight: 44, borderWidth: 1, borderColor: t.line, borderRadius: 9, backgroundColor: t.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, marginTop: 8 }}>
            <Icon name="image" size={16} /><Txt style={tx(F.sans, 12)}>Add image, video or project</Txt>
          </Pressable>
          <Txt style={{ ...tx(F.sans, 11, 1.5), color: t.sec, marginTop: 12 }}>Keep credits accurate and only share work you have permission to publish.</Txt>
        </View>
      </Sheet>
    </View>
  );
}

/* ================================================================ AI ASSIST */

export function AiAssistant({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [query, setQuery] = useState('');
  const [asked, setAsked] = useState('');
  const [loading, setLoading] = useState(false);
  const ask = (v = query) => {
    if (!v.trim()) return;
    setQuery(v); setLoading(true);
    setTimeout(() => { setAsked(v); setLoading(false); }, 500);
  };
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => navigate('home')} title="Meemos AI" action={<Icon name="sparkle" />} />
      <Screen>
        <View style={{ paddingTop: 38, paddingHorizontal: 20, paddingBottom: 26 }}>
          <Eyebrow>DISCOVERY ASSISTANT</Eyebrow>
          <H size={45} lh={0.92} style={{ marginTop: 13, marginBottom: 16 }}>{'Ask with an idea,\n'}<Em>not a filter.</Em></H>
          <Txt style={{ ...tx(F.sans, 12, 1.6), color: t.sec, maxWidth: 370 }}>Search across verified profiles, projects, events and active opportunities. Meemos explains why each result appears.</Txt>
          <View style={{ padding: 12, borderWidth: 1, borderColor: t.line, borderRadius: 13, backgroundColor: t.surface, marginTop: 22, flexDirection: 'row', alignItems: 'flex-end', gap: 4 }}>
            <TextInput multiline value={query} onChangeText={setQuery} placeholder="Find cinematographers in Pune with independent film experience." placeholderTextColor={t.sec}
              style={{ flex: 1, minHeight: 66, textAlignVertical: 'top', ...tx(F.sans, 14, 1.5), color: t.charcoal }} />
            <Pressable accessibilityLabel="Search" onPress={() => ask()} style={{ width: 40, height: 40, borderRadius: 9, backgroundColor: t.btn, alignItems: 'center', justifyContent: 'center' }}><Icon name="arrow" color="#fff" /></Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }} contentContainerStyle={{ gap: 6 }}>
            {['Movement directors available in June', 'Documentary projects seeking composers', 'Film workshops near London'].map((x) => (
              <Pressable key={x} onPress={() => ask(x)} style={{ minHeight: 33, paddingHorizontal: 10, borderWidth: 1, borderColor: t.line, borderRadius: 18, justifyContent: 'center' }}><Txt style={tx(F.sans, 12)}>{x}</Txt></Pressable>
            ))}
          </ScrollView>
        </View>
        {loading ? (
          <Pulse style={{ marginHorizontal: 20, marginVertical: 10, padding: 18, borderRadius: 12, backgroundColor: t.slate, flexDirection: 'row', gap: 10 }}>
            <Icon name="sparkle" color="#fff" size={24} />
            <View style={{ gap: 5, flex: 1 }}><Txt style={{ ...tx(F.sansB, 12), color: '#fff' }}>Searching the Meemos ecosystem</Txt><Txt style={{ ...tx(F.sans, 11), color: 'rgba(255,255,255,0.8)' }}>Comparing roles, skills, availability and verified work…</Txt></View>
          </Pulse>
        ) : asked ? (
          <View style={{ paddingHorizontal: 20, paddingBottom: 45 }}>
            <View style={{ padding: 15, borderRadius: 11, backgroundColor: t.surface2, marginBottom: 28 }}>
              <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy }}>SEARCH INTERPRETATION</Txt>
              <Txt style={{ ...tx(F.sans, 12, 1.6), marginTop: 7 }}>Showing professionals whose verified work and stated availability relate to “{asked}”. No experience or credits were generated.</Txt>
            </View>
            <SectionHead eyebrow="BEST MATCHES" title="People & possibilities" />
            {[
              { to: 'professional' as const, img: photos.film, tag: '89% RELEVANCE', h: 'Luca Ferri', p: 'Cinematographer · Milan · Available for travel', why: '4 independent film credits, 35mm experience and June availability.' },
              { to: 'project' as const, img: photos.production, tag: 'RELATED PROJECT', h: 'Notes on Falling', p: 'Short film · London', why: 'Seeking a camera assistant for two post-production pickups.' },
            ].map((r) => (
              <Pressable key={r.h} onPress={() => navigate(r.to)} style={{ borderWidth: 1, borderColor: t.line, borderRadius: 12, backgroundColor: t.surface, padding: 8, flexDirection: 'row', gap: 12, marginBottom: 10 }}>
                <Pic uri={r.img} radius={8} style={{ width: 105, height: 145 }} />
                <View style={{ flex: 1, paddingVertical: 8, paddingRight: 6 }}>
                  <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy }}>{r.tag}</Txt>
                  <H size={22} family={F.serif} style={{ marginTop: 7, marginBottom: 4 }}>{r.h}</H>
                  <Txt style={{ ...tx(F.sans, 12, 1.5), color: t.sec }}>{r.p}</Txt>
                  <Txt style={{ ...tx(F.sans, 12, 1.5), color: t.sec, marginTop: 10 }}><Txt style={tx(F.sansB, 12)}>WHY: </Txt>{r.why}</Txt>
                </View>
              </Pressable>
            ))}
          </View>
        ) : (
          <View style={{ alignItems: 'center', paddingTop: 45, paddingHorizontal: 20, paddingBottom: 45 }}>
            <Icon name="search" size={30} color={t.sec} />
            <H size={25} family={F.serif} style={{ marginTop: 16, marginBottom: 8, textAlign: 'center' }}>Your creative brief can be specific.</H>
            <Txt style={{ ...tx(F.sans, 12), color: t.sec, textAlign: 'center' }}>Include a discipline, location, working style, experience or availability.</Txt>
          </View>
        )}
      </Screen>
    </View>
  );
}
