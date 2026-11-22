import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';
import { Nav, photos, professionals } from './data';
import { Hero } from './EventsOpps';
import {
  Chips, Em, Eyebrow, Field, FieldLabel, H, Icon, IconBtn, Input, OutlineBtn, Pic, PrimaryBtn, Progress, Screen,
  SectionHead, Select, Sheet, StickyAction, Switch, Tags, Toggle, TopBar, Txt,
} from './kit';
import { F, tx, useTheme } from './theme';

const Stats = ({ items }: { items: [string, string][] }) => {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', borderTopWidth: 1, borderBottomWidth: 1, borderColor: t.line, marginTop: 30, marginBottom: 36, paddingVertical: 18 }}>
      {items.map(([n, l], i) => (
        <View key={l} style={{ flex: 1, alignItems: 'center', gap: 4, borderRightWidth: i < items.length - 1 ? 1 : 0, borderColor: t.line }}>
          <Txt style={tx(F.serif, 25)}>{n}</Txt><Txt style={{ ...tx(F.mono, 8), textTransform: 'uppercase' }}>{l}</Txt>
        </View>
      ))}
    </View>
  );
};
const LinkList = ({ items }: { items: string[] }) => {
  const t = useTheme();
  return (
    <View>
      {items.map((x) => (
        <Pressable key={x} style={{ minHeight: 49, borderTopWidth: 1, borderColor: t.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Txt style={tx(F.sans, 12)}>{x}</Txt><Icon name="arrow" />
        </Pressable>
      ))}
    </View>
  );
};
const Row2 = ({ a, b, c }: { a: string; b: string; c: string }) => {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', paddingVertical: 14, borderTopWidth: 1, borderColor: t.line }}>
      <Txt style={{ ...tx(F.mono, 9), width: 55 }}>{a}</Txt>
      <View style={{ flex: 1, gap: 3 }}><Txt style={tx(F.sansB, 12)}>{b}</Txt><Txt style={{ ...tx(F.sans, 9), color: t.mute }}>{c}</Txt></View>
    </View>
  );
};

/* ============================================================ PROFESSIONAL */

export function Professional({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const { height } = useWindowDimensions();
  const [connected, setConnected] = useState(false);
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <Screen>
        <Hero uri={photos.director} onBack={() => navigate('discover')} height={Math.max(440, height * 0.56)}>
          <Txt style={{ ...tx(F.monoM, 8, undefined, 0.1), color: '#fff', position: 'absolute', left: 20, bottom: 18 }}>AVAILABLE FOR SELECTED PROJECTS</Txt>
        </Hero>
        <View style={{ paddingTop: 30, paddingHorizontal: 20, paddingBottom: 40 }}>
          <Eyebrow>DIRECTOR · PLAYWRIGHT</Eyebrow>
          <H size={57} lh={0.85} style={{ marginTop: 13, marginBottom: 19 }}>{'Amara\n'}<Em>Okafor.</Em></H>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <Icon name="location" size={16} /><Txt style={{ ...tx(F.sans, 12), color: t.sec }}>London · Works internationally</Txt>
          </View>
          <Txt style={{ ...tx(F.serif, 20, 1.42), marginVertical: 27 }}>I make intimate, formally restless theatre about memory, migration and the stories we inherit. Currently developing a new work between London and Lagos.</Txt>
          <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
            <PrimaryBtn style={{ flex: 1 }} onPress={() => setConnected(true)} label={connected ? undefined : 'Connect'} icon={connected ? null : 'arrow'}>
              {connected ? (<View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Icon name="check" color="#fff" /><Txt style={{ ...tx(F.sansSB, 14), color: '#fff' }}>Request sent</Txt></View>) : undefined}
            </PrimaryBtn>
            <IconBtn name="bookmark" bordered label="Save" />
          </View>
          <Stats items={[['12', 'Projects'], ['08', 'Credits'], ['14y', 'Practice']]} />
          <SectionHead eyebrow="SELECTED WORK" title="Portfolio" />
          <Pressable onPress={() => navigate('project')} style={{ height: 390, borderRadius: 14, overflow: 'hidden', backgroundColor: '#2c2025' }}>
            <Pic uri={photos.theatre} style={{ flex: 1 }} />
            <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: '40%', backgroundColor: 'rgba(28,13,18,0.45)' }} />
            <Txt style={{ ...tx(F.monoM, 8), color: '#fff', position: 'absolute', left: 18, bottom: 112 }}>THEATRE · 2025</Txt>
            <H size={40} lh={0.9} family={F.serif} style={{ color: '#fff', position: 'absolute', left: 18, bottom: 17 }}>{'The Things\nWe Carry'}</H>
          </Pressable>
          <View style={{ marginVertical: 40 }}>
            <SectionHead eyebrow="EXPERIENCE" title="Selected credits" />
            <Row2 a="2025" b="The Things We Carry" c="Writer & Director · Almeida Theatre · Verified credit" />
            <Row2 a="2023" b="After the Rain" c="Director · Young Vic" />
            <Row2 a="2022" b="Mother Tongue" c="Associate Director · National Theatre" />
          </View>
          <SectionHead eyebrow="EDUCATION & DEVELOPMENT" title="Training" />
          <Row2 a="2012–14" b="MA Theatre Directing" c="Royal Holloway, University of London" />
          <Row2 a="2024" b="International Directors Lab" c="Schaubühne · Berlin" />
          <View style={{ marginTop: 34 }}><SectionHead eyebrow="PRACTICE" title="Skills & languages" /></View>
          <Tags size={10} pad="8px 10px" items={['New writing', 'Devising', 'Actor direction', 'Dramaturgy', 'English', 'Yoruba']} />
          <View style={{ marginTop: 34 }}><SectionHead eyebrow="LINKS" title="Elsewhere" /></View>
          <LinkList items={['amaraworks.com', 'Vimeo showreel', 'Professional representation']} />
        </View>
      </Screen>
    </View>
  );
}

/* ================================================================ PROFILE */

export function Profile({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const grid: [any, string, string, Parameters<Nav>[0] | null][] = [
    ['eye', '248', 'Profile views', null], ['users', '36', 'Connections', 'network'],
    ['briefcase', '04', 'Applications', 'applications'], ['plus', 'Create', 'Add new work', 'create'],
  ];
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar title="Profile" action={<IconBtn name="settings" label="Settings" onPress={() => navigate('settings')} />} />
      <Screen nav>
        <View style={{ paddingVertical: 23, paddingHorizontal: 20, alignItems: 'center' }}>
          <View style={{ width: 108, height: 108, marginBottom: 20 }}>
            <Pic uri={photos.portrait} round style={{ width: 108, height: 108 }} />
            <View style={{ position: 'absolute', right: 4, bottom: 8, width: 14, height: 14, borderRadius: 7, backgroundColor: t.success, borderWidth: 3, borderColor: t.ivory }} />
          </View>
          <Eyebrow>ACTOR · MOVEMENT ARTIST · WRITER</Eyebrow>
          <H size={45} lh={0.86} style={{ marginTop: 12, marginBottom: 16, textAlign: 'center' }}>{'Amélie\n'}<Em>Laurent.</Em></H>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Icon name="location" size={15} /><Txt style={{ ...tx(F.sans, 12), color: t.mute }}>London, United Kingdom</Txt>
          </View>
          <OutlineBtn style={{ marginTop: 14, minHeight: 39 }} label="Edit profile" onPress={() => navigate('editProfile')} />
        </View>

        <View style={{ marginTop: 10, marginHorizontal: 20, marginBottom: 22, padding: 18, backgroundColor: t.isDark ? t.surface2 : t.ink, borderRadius: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Txt style={{ ...tx(F.mono, 8), color: '#F5F0E8' }}>PROFILE STRENGTH</Txt><Txt style={{ ...tx(F.sansB, 12), color: '#F5F0E8' }}>82%</Txt>
          </View>
          <View style={{ height: 2, backgroundColor: '#5c5559', marginVertical: 12 }}><View style={{ height: 2, width: '82%', backgroundColor: t.brass }} /></View>
          <Txt style={{ ...tx(F.sans, 9), color: '#D9CFC6' }}>Add two recent credits to appear in more searches.</Txt>
        </View>

        <View style={{ marginHorizontal: 20, flexDirection: 'row', flexWrap: 'wrap', borderTopWidth: 1, borderLeftWidth: 1, borderColor: t.line }}>
          {grid.map(([ic, n, l, to]) => (
            <Pressable key={l} onPress={() => to && navigate(to)} style={{ width: '50%', minHeight: 115, padding: 14, justifyContent: 'space-between', borderRightWidth: 1, borderBottomWidth: 1, borderColor: t.line }}>
              <Icon name={ic} />
              <View><Txt style={tx(F.serif, 26)}>{n}</Txt><Txt style={{ ...tx(F.sans, 9), color: t.mute }}>{l}</Txt></View>
            </Pressable>
          ))}
        </View>

        <View style={{ paddingVertical: 38, paddingHorizontal: 20 }}>
          <SectionHead eyebrow="ABOUT" title="Biography" />
          <Txt style={{ ...tx(F.serif, 17, 1.5), marginBottom: 38 }}>Actor and movement artist working across stage and screen. Interested in formally bold, physically rigorous stories that cross borders.</Txt>
          <SectionHead eyebrow="CURRENTLY" title="Open to" />
          <Tags size={10} pad="8px 10px" items={['Screen roles', 'New writing', 'Movement R&D', 'Voice work']} />
          <View style={{ marginTop: 30 }}><SectionHead eyebrow="RECENT WORK" title="Portfolio" action="Manage" onAction={() => navigate('portfolio')} /></View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
            <Pic uri={photos.hero} style={{ width: '48.9%', height: 180 }} />
            <Pic uri={photos.theatre} style={{ width: '48.9%', height: 180 }} />
            <Pressable onPress={() => navigate('create')} style={{ width: '48.9%', height: 180, backgroundColor: t.surface2, alignItems: 'center', justifyContent: 'center', gap: 7 }}>
              <Icon name="plus" /><Txt style={tx(F.sans, 9)}>Add work</Txt>
            </Pressable>
          </View>
        </View>
      </Screen>
    </View>
  );
}

/* =============================================================== SETTINGS */

export function Settings({ navigate, dark, onToggleTheme }: { navigate: Nav; dark: boolean; onToggleTheme: () => void }) {
  const t = useTheme();
  const label = (s: string) => <Txt style={{ ...tx(F.monoM, 9, 1.4, 0.13), color: t.burgundy, marginTop: 27, marginBottom: 8 }}>{s}</Txt>;
  const row = (b: string, small: string | undefined, onPress?: () => void) => (
    <Pressable key={b} onPress={onPress} style={{ minHeight: 67, paddingVertical: 12, borderBottomWidth: 1, borderColor: t.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <View style={{ gap: 5, flex: 1 }}><Txt style={tx(F.sansB, 12)}>{b}</Txt>{small ? <Txt style={{ ...tx(F.sans, 9), color: t.mute }}>{small}</Txt> : null}</View>
      <Icon name="arrow" />
    </Pressable>
  );
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => navigate('profile')} title="Settings" />
      <Screen>
        <View style={{ paddingTop: 15, paddingHorizontal: 20, paddingBottom: 40 }}>
          {label('PERSONALISATION')}
          <Pressable accessibilityRole="switch" accessibilityState={{ checked: dark }} onPress={onToggleTheme} style={{ minHeight: 67, paddingVertical: 12, borderBottomWidth: 1, borderColor: t.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ gap: 5 }}><Txt style={tx(F.sansB, 12)}>Appearance</Txt><Txt style={{ ...tx(F.sans, 9), color: t.mute }}>{dark ? 'Dark mode' : 'Light mode'}</Txt></View>
            <Switch on={dark} />
          </Pressable>
          {row('Creative interests', '7 selected')}
          {row('Professional roles', 'Actor, Movement artist, Writer')}
          {row('Goals', 'Collaborate, paid work, events')}
          {row('Location & availability', 'London · International · Available June')}
          {label('PRIVACY')}
          <Toggle label="Visible in search" note="Let verified members discover you" initial />
          <Toggle label="Show availability" note="Display your work status publicly" initial />
          {row('Blocked accounts', 'Review and manage blocked people')}
          {label('NOTIFICATIONS')}
          <Toggle label="Opportunity matches" initial />
          <Toggle label="Collaborator requests" initial />
          <Toggle label="Events near me" />
          {label('ACCOUNT')}
          {row('Saved items', 'People, projects, events and opportunities', () => navigate('saved'))}
          {row('Activity & messages', 'Invitations, confirmations and enquiries', () => navigate('activity'))}
          {row('AI preferences', 'Recommendations on · writing help off', () => navigate('ai'))}
          {row('Organisations & teams', 'Create or manage an organisation profile', () => navigate('organizationCreate'))}
          {row('Security & support', 'Password, devices, help centre')}
          {row('Account details', 'Email, password and linked accounts')}
          <Pressable onPress={() => navigate('auth')} style={{ minHeight: 67, justifyContent: 'center', borderBottomWidth: 1, borderColor: t.line }}>
            <Txt style={{ ...tx(F.sans, 12), color: t.burgundy }}>Sign out</Txt>
          </Pressable>
        </View>
      </Screen>
    </View>
  );
}

/* ============================================================ EDIT PROFILE */

export function EditProfile({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [section, setSection] = useState('Identity');
  const [roles, setRoles] = useState(['Actor', 'Movement artist', 'Writer']);
  const [skills, setSkills] = useState(['Devising', 'Screen acting', 'Movement', 'Voice']);
  const [saved, setSaved] = useState(false);
  const [avail, setAvail] = useState('Available from June');
  const [radius, setRadius] = useState('International');
  const tog = (v: string, a: string[], set: (n: string[]) => void) => set(a.includes(v) ? a.filter((x) => x !== v) : [...a, v]);
  const ChipSet = ({ items, on, set }: { items: string[]; on: string[]; set: (n: string[]) => void }) => (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
      {items.map((x) => {
        const a = on.includes(x);
        return (
          <Pressable key={x} onPress={() => tog(x, on, set)} style={{ minHeight: 37, paddingHorizontal: 12, borderRadius: 20, borderWidth: 1, borderColor: a ? t.btn : t.line, backgroundColor: a ? t.btn : t.surface, flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            {a && <Icon name="check" size={13} color="#fff" />}<Txt style={{ ...tx(F.sans, 9), color: a ? '#fff' : t.charcoal }}>{x}</Txt>
          </Pressable>
        );
      })}
    </View>
  );
  const lbl = (s: string) => <Txt style={{ ...tx(F.monoM, 9, 1.4, 0.13), color: t.burgundy, marginTop: 27, marginBottom: 8 }}>{s}</Txt>;
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => navigate('profile')} title="Edit profile" action={<Pressable onPress={() => setSaved(true)} hitSlop={8}><Txt style={{ ...tx(F.sansSB, 12), textDecorationLine: 'underline' }}>Save</Txt></Pressable>} />
      <View style={{ flexDirection: 'row', paddingHorizontal: 20, borderBottomWidth: 1, borderColor: t.line }}>
        {['Identity', 'Practice', 'Experience'].map((x) => (
          <Pressable key={x} onPress={() => setSection(x)} style={{ flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 2, borderColor: section === x ? t.burgundy : 'transparent' }}>
            <Txt style={{ ...tx(section === x ? F.sansB : F.sans, 12), color: section === x ? t.burgundy : t.charcoal }}>{x}</Txt>
          </Pressable>
        ))}
      </View>
      <Screen>
        <View style={{ paddingTop: 28, paddingHorizontal: 20, paddingBottom: 60 }}>
          {section === 'Identity' && (
            <>
              <View style={{ width: 120, height: 120, alignSelf: 'center', marginBottom: 30 }}>
                <Pic uri={photos.portrait} round style={{ width: 120, height: 120 }} />
                <View style={{ position: 'absolute', right: -18, bottom: 2, minHeight: 34, paddingHorizontal: 9, borderWidth: 1, borderColor: t.line, borderRadius: 9, backgroundColor: t.surface, flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                  <Icon name="image" size={14} /><Txt style={tx(F.sans, 9)}>Change</Txt>
                </View>
              </View>
              <View style={{ gap: 15, marginBottom: 20 }}>
                <Field label="Professional name" defaultValue="Amélie Laurent" />
                <Field label="Headline" defaultValue="Actor · Movement artist · Writer" />
                <Field label="Biography" rows={6} defaultValue="Actor and movement artist working across stage and screen. Interested in formally bold, physically rigorous stories that cross borders." />
                <Field label="Location" defaultValue="London, United Kingdom" />
                <Field label="Professional website" defaultValue="https://amelielaurent.work" autoCapitalize="none" />
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderTopWidth: 1, borderBottomWidth: 1, borderColor: t.line, paddingVertical: 16, marginTop: 20 }}>
                <View style={{ flex: 1, gap: 4 }}><Txt style={tx(F.sansB, 10)}>Availability</Txt><Txt style={{ ...tx(F.sans, 8), color: t.sec }}>Visible to verified members</Txt></View>
                <View style={{ width: 175 }}><Select compact value={avail} onChange={setAvail} options={['Available now', 'Available from June', 'Not currently available']} /></View>
              </View>
            </>
          )}
          {section === 'Practice' && (
            <>
              {lbl('PROFESSIONAL ROLES')}
              <ChipSet items={['Actor', 'Director', 'Movement artist', 'Writer', 'Producer', 'Voice artist']} on={roles} set={setRoles} />
              {lbl('SKILLS')}
              <ChipSet items={['Devising', 'Screen acting', 'Movement', 'Voice', 'Stage combat', 'Improvisation', 'Dance', 'Playwriting']} on={skills} set={setSkills} />
              <View style={{ gap: 15, marginTop: 28 }}>
                <Field label="Languages" defaultValue="English, French" />
                <FieldLabel label="Working radius"><Select value={radius} onChange={setRadius} options={['Local', 'Nationwide', 'International', 'Remote only']} /></FieldLabel>
              </View>
            </>
          )}
          {section === 'Experience' && (
            <>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 22 }}>
                <View><Eyebrow>CREDITS & TRAINING</Eyebrow><H size={30} family={F.serif} style={{ marginTop: 5 }}>Experience</H></View>
                <Pressable style={{ minHeight: 36, paddingHorizontal: 10, borderWidth: 1, borderColor: t.line, borderRadius: 8, backgroundColor: t.surface, flexDirection: 'row', alignItems: 'center', gap: 5 }}><Icon name="plus" size={14} /><Txt style={tx(F.sans, 9)}>Add</Txt></Pressable>
              </View>
              {[['Still / Moving', 'Lead performer · Field Arts · 2025'], ['After the Rain', 'Ensemble · Young Vic · 2023'], ['MA Movement Practice', 'Central · 2021']].map(([a, b]) => (
                <Pressable key={a} style={{ borderTopWidth: 1, borderColor: t.line, paddingVertical: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ gap: 4 }}><Txt style={tx(F.sansB, 10)}>{a}</Txt><Txt style={{ ...tx(F.sans, 8), color: t.sec }}>{b}</Txt></View><Icon name="arrow" />
                </Pressable>
              ))}
              <View style={{ flexDirection: 'row', gap: 9, padding: 13, borderRadius: 10, backgroundColor: t.surface2, marginTop: 20 }}>
                <Icon name="check" /><Txt style={{ ...tx(F.sans, 8, 1.5), color: t.sec, flex: 1 }}>Confirmed project credits are edited by the project owner. You can request corrections at any time.</Txt>
              </View>
            </>
          )}
        </View>
      </Screen>
      {saved && (
        <View style={{ position: 'absolute', left: 20, right: 20, bottom: 24, minHeight: 52, borderRadius: 11, paddingHorizontal: 14, backgroundColor: t.ink, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Icon name="check" color="#F5F0E8" /><Txt style={{ ...tx(F.sans, 12), color: '#F5F0E8', flex: 1 }}>Profile changes saved</Txt>
          <Pressable onPress={() => setSaved(false)} hitSlop={10}><Icon name="close" size={15} color="#F5F0E8" /></Pressable>
        </View>
      )}
    </View>
  );
}

/* ========================================================== PORTFOLIO MGR */

export function PortfolioManager({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [filter, setFilter] = useState('All');
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [items, setItems] = useState([
    { title: 'Notes on Falling', type: 'Video', image: photos.production },
    { title: 'Still / Moving', type: 'Images', image: photos.hero },
    { title: 'Voice reel 2026', type: 'External link', image: photos.theatre },
  ]);
  const close = () => { setUploading(false); setEditing(null); };
  const shown = items.filter((i) => filter === 'All' || i.type.startsWith(filter === 'Links' ? 'External' : filter));
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => navigate('profile')} title="Portfolio" action={<IconBtn name="plus" label="Add work" onPress={() => setUploading(true)} />} />
      <Screen>
        <View style={{ paddingTop: 28, paddingHorizontal: 20, paddingBottom: 60 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 22 }}>
            <View><Eyebrow>PUBLIC WORK</Eyebrow><H size={40} lh={0.95} family={F.serif} style={{ marginTop: 7 }}>Your portfolio</H></View>
            <Txt style={{ ...tx(F.sans, 9), color: t.mute }}>{items.length} items</Txt>
          </View>
          <Chips items={['All', 'Images', 'Video', 'Links']} value={filter} onChange={setFilter} />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
            {shown.map((item, i) => (
              <View key={item.title} style={{ width: '48.5%', padding: 7, paddingBottom: 11, borderWidth: 1, borderColor: t.line, borderRadius: 12, backgroundColor: t.surface }}>
                <Pic uri={item.image} radius={8} style={{ width: '100%', height: 175, marginBottom: 10 }} />
                <Txt style={{ ...tx(F.monoM, 7), color: t.burgundy }}>{`0${i + 1} · ${item.type.toUpperCase()}`}</Txt>
                <H size={18} family={F.serif} style={{ marginTop: 6, marginBottom: 10 }}>{item.title}</H>
                <View style={{ flexDirection: 'row', gap: 6 }}>
                  <Pressable onPress={() => setEditing(item.title)} style={{ minHeight: 32, paddingHorizontal: 10, borderRadius: 6, backgroundColor: t.surface2, justifyContent: 'center' }}><Txt style={tx(F.sans, 9)}>Edit</Txt></Pressable>
                  <Pressable onPress={() => setItems(items.filter((w) => w.title !== item.title))} style={{ minHeight: 32, paddingHorizontal: 10, borderRadius: 6, backgroundColor: t.surface2, justifyContent: 'center' }}><Txt style={tx(F.sans, 9)}>Remove</Txt></Pressable>
                </View>
              </View>
            ))}
          </View>
        </View>
      </Screen>
      <Sheet visible={uploading || !!editing} onClose={close}>
        <View style={{ padding: 20 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
            <View style={{ flex: 1 }}><Eyebrow>{editing ? 'EDIT PORTFOLIO ITEM' : 'ADD NEW WORK'}</Eyebrow><H size={28} family={F.serif} style={{ marginVertical: 5 }}>{editing || 'Choose a format'}</H></View>
            <IconBtn name="close" onPress={close} />
          </View>
          {!editing ? (
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {([['image', 'Images'], ['eye', 'Video / showreel'], ['arrow', 'External link']] as const).map(([ic, l]) => (
                <Pressable key={l} onPress={() => setEditing('Untitled work')} style={{ flex: 1, minHeight: 110, borderWidth: 1, borderColor: t.line, borderRadius: 11, backgroundColor: t.surface, alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  <Icon name={ic} /><Txt style={{ ...tx(F.sansB, 9), textAlign: 'center' }}>{l}</Txt>
                </Pressable>
              ))}
            </View>
          ) : (
            <>
              <View style={{ gap: 15, marginBottom: 20 }}>
                <Field label="Title" defaultValue={editing} />
                <Field label="Your role" defaultValue="Performer & co-creator" />
                <Field label="Description" rows={4} defaultValue="A movement-led work exploring memory and gravity." />
                <Field label="External URL" placeholder="https://" autoCapitalize="none" />
              </View>
              <PrimaryBtn icon="check" label="Save portfolio item" onPress={() => {
                if (editing === 'Untitled work') setItems([...items, { title: 'New portfolio work', type: 'Video', image: photos.rehearsal }]);
                close();
              }} />
            </>
          )}
        </View>
      </Sheet>
    </View>
  );
}

/* ============================================================ ORGANISATION */

export function Organization({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [following, setFollowing] = useState(false);
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <Screen>
        <StatusBar style="light" />
        <View style={{ height: 260 + 0 }}>
          <Hero uri={photos.audience} onBack={() => navigate('opportunity')} height={260} />
        </View>
        <View style={{ paddingHorizontal: 20, paddingBottom: 45 }}>
          <View style={{ width: 68, height: 68, marginTop: -34, marginBottom: 22, borderWidth: 4, borderColor: t.ivory, borderRadius: 12, backgroundColor: t.ink, alignItems: 'center', justifyContent: 'center' }}>
            <Txt style={{ ...tx(F.serif, 22), color: '#F5F0E8' }}>NL</Txt>
          </View>
          <Eyebrow>VERIFIED ORGANISATION · THEATRE</Eyebrow>
          <H size={48} lh={0.88} style={{ marginTop: 13, marginBottom: 18 }}>{'Northlight\n'}<Em>Theatre Co.</Em></H>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
            <Icon name="location" size={16} /><Txt style={{ ...tx(F.sans, 12), color: t.sec }}>London · Touring nationally</Txt>
          </View>
          <Txt style={{ ...tx(F.serif, 20, 1.42), marginVertical: 27 }}>An artist-led producing company making formally ambitious new theatre with movement, live sound and contemporary writing at its centre.</Txt>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <PrimaryBtn style={{ flex: 1 }} onPress={() => setFollowing(!following)} icon={following ? null : 'plus'}
              label={following ? undefined : 'Follow organisation'}>
              {following ? (<View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Icon name="check" color="#fff" /><Txt style={{ ...tx(F.sansSB, 14), color: '#fff' }}>Following</Txt></View>) : undefined}
            </PrimaryBtn>
            <OutlineBtn style={{ width: 105, minHeight: 56 }} label="Contact" onPress={() => navigate('activity')} />
          </View>
          <Stats items={[['14', 'Productions'], ['03', 'Open roles'], ['2017', 'Founded']]} />
          <SectionHead eyebrow="NOW HIRING" title="Open opportunities" />
          <Pressable onPress={() => navigate('opportunity')} style={{ padding: 18, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line, borderRadius: 14 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Txt style={{ ...tx(F.mono, 9), color: t.burgundy }}>01</Txt><Txt style={{ ...tx(F.monoM, 8, undefined, 0.08), color: t.burgundy }}>OPEN UNTIL 31 MAY</Txt><Icon name="arrow" color={t.burgundy} />
            </View>
            <H size={27} lh={1.05} family={F.serif} style={{ marginTop: 18, marginBottom: 6 }}>Lead performer for “Salt / Water”</H>
            <Txt style={{ ...tx(F.sans, 10), color: t.mute }}>Paid · London · Rehearsals in June</Txt>
          </Pressable>
          <View style={{ marginTop: 34 }}><SectionHead eyebrow="SELECTED WORK" title="Recent productions" /></View>
          <View style={{ backgroundColor: t.surface, borderWidth: 1, borderColor: t.line, borderRadius: 11, overflow: 'hidden' }}>
            <Pic uri={photos.theatre} style={{ width: '100%', height: 245 }} />
            <View style={{ padding: 16 }}>
              <Txt style={{ ...tx(F.monoM, 8), color: t.burgundy }}>2025 · NEW WRITING</Txt>
              <H size={26} family={F.serif} style={{ marginVertical: 7 }}>The Things We Carry</H>
              <Txt style={{ ...tx(F.sans, 8), color: t.sec }}>Almeida Theatre · London</Txt>
            </View>
          </View>
          <View style={{ marginTop: 34 }}><SectionHead eyebrow="CONTACT" title="Professional links" /></View>
          <LinkList items={['northlighttheatre.org', 'General enquiries']} />
        </View>
      </Screen>
    </View>
  );
}

/* ====================================================== ORGANISATION CREATE */

export function OrganizationCreate({ navigate }: { navigate: Nav }) {
  const t = useTheme();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [type, setType] = useState('Theatre company');
  const [agreed, setAgreed] = useState(true);
  const next = () => {
    if (!name.trim()) return setError('Enter the organisation’s public name.');
    setError(''); setStep(step + 1);
  };
  if (step === 2)
    return (
      <View style={{ flex: 1, backgroundColor: t.btn, justifyContent: 'center', padding: 35 }}>
        <StatusBar style="light" />
        <View style={{ alignItems: 'center' }}>
          <View style={{ width: 70, height: 70, borderRadius: 35, borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)', alignItems: 'center', justifyContent: 'center', marginBottom: 45 }}><Icon name="check" size={32} color="#fff" /></View>
          <Eyebrow style={{ color: '#fff' }}>ORGANISATION CREATED</Eyebrow>
          <H size={48} lh={0.9} style={{ color: '#fff', marginVertical: 16, textAlign: 'center' }}>{'Your team has\n'}<Em>a new home.</Em></H>
          <Txt style={{ ...tx(F.serif, 16, 1.4), color: '#fff', textAlign: 'center', marginBottom: 40 }}>{name} is ready for projects, team members and opportunities.</Txt>
          <PrimaryBtn light style={{ alignSelf: 'stretch' }} label="View organisation" onPress={() => navigate('organization')} />
        </View>
      </View>
    );
  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={() => (step ? setStep(step - 1) : navigate('discover'))} title="Create organisation" action={<Txt style={tx(F.monoM, 8)}>{`0${step + 1} / 02`}</Txt>} />
      <Progress pct={(step + 1) * 50} />
      <Screen sticky>
        <View style={{ paddingTop: 28, paddingHorizontal: 20, paddingBottom: 60 }}>
          <Eyebrow>{step ? 'PUBLIC PROFILE' : 'ORGANISATION IDENTITY'}</Eyebrow>
          <H size={40} lh={0.95} family={F.serif} style={{ marginTop: 13, marginBottom: 27 }}>{step ? 'Tell people\nwhat you make.' : 'Build a home\nfor your team.'}</H>
          {step === 0 ? (
            <View style={{ gap: 15 }}>
              <Field label="Organisation name" value={name} onChangeText={setName} placeholder="e.g. Northlight Theatre Co." />
              <FieldLabel label="Organisation type"><Select value={type} onChange={setType} options={['Theatre company', 'Film production company', 'Festival', 'Creative collective', 'Venue']} /></FieldLabel>
              <Field label="Your role" defaultValue="Founder / authorised representative" />
            </View>
          ) : (
            <>
              <Pressable style={{ height: 155, borderWidth: 1, borderStyle: 'dashed', borderColor: t.sec, alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 25 }}>
                <Icon name="image" size={30} /><Txt style={tx(F.sansB, 11)}>Add logo or mark</Txt><Txt style={{ ...tx(F.sans, 8), color: t.sec }}>Square image recommended</Txt>
              </Pressable>
              <View style={{ gap: 15, marginBottom: 20 }}>
                <Field label="About" rows={5} defaultValue="An artist-led organisation creating ambitious new work across stage and screen." />
                <Field label="Location" defaultValue="London, United Kingdom" />
                <Field label="Website" placeholder="https://" autoCapitalize="none" />
              </View>
              <Pressable onPress={() => setAgreed(!agreed)} style={{ flexDirection: 'row', gap: 10, padding: 15, borderRadius: 10, backgroundColor: t.surface2 }}>
                <View style={{ width: 18, height: 18, borderRadius: 4, borderWidth: 1, borderColor: t.btn, backgroundColor: agreed ? t.btn : 'transparent', alignItems: 'center', justifyContent: 'center' }}>{agreed && <Icon name="check" size={12} color="#fff" />}</View>
                <Txt style={{ ...tx(F.sans, 9, 1.5), flex: 1 }}>I am authorised to create and manage this organisation.</Txt>
              </Pressable>
            </>
          )}
          {error ? <Txt accessibilityRole="alert" style={{ ...tx(F.sans, 12, 1.5), color: t.error, padding: 13, borderWidth: 1, borderColor: t.error, borderRadius: 9, marginTop: 16 }}>{error}</Txt> : null}
        </View>
      </Screen>
      <StickyAction><PrimaryBtn label={step ? 'Create organisation' : 'Continue'} onPress={next} /></StickyAction>
    </View>
  );
}
