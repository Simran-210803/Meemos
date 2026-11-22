import React, { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { photos } from './data';
import { Em, Eyebrow, Field, FieldLabel, H, Icon, Input, OutlineBtn, Pic, PrimaryBtn, Progress, Screen, StickyAction, TextBtn, Toggle, TopBar, Txt, B } from './kit';
import { F, tx, useTheme } from './theme';

const data = [
  { kicker: 'YOUR PRACTICE', title: 'What do you bring to the room?', copy: 'Choose every role that feels like yours. You can edit this anytime.',
    options: ['Actor', 'Director', 'Choreographer', 'Filmmaker', 'Writer', 'Composer', 'Producer', 'Designer'] },
  { kicker: 'YOUR CURIOSITY', title: 'What moves you?', copy: 'We’ll use these interests to shape your cultural feed.',
    options: ['Independent cinema', 'New writing', 'Contemporary dance', 'Immersive work', 'Live music', 'Documentary', 'Opera', 'Digital performance'] },
  { kicker: 'YOUR CRAFT', title: 'Name your strengths.', copy: 'Select skills collaborators should find you for.',
    options: ['Devising', 'Movement direction', 'Screenwriting', 'Casting', 'Editing', '16mm film', 'Stage combat', 'Sound design'] },
  { kicker: 'YOUR DIRECTION', title: 'What are you here to find?', copy: 'Set your goals so recommendations work harder for you.',
    options: ['Find collaborators', 'Book paid work', 'Build my portfolio', 'Join a project', 'Discover events', 'Mentor others'] },
];

function ChoiceGrid({ options, selected, onToggle, top }: { options: string[]; selected?: string[]; onToggle?: (o: string) => void; top?: number }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', borderTopWidth: 1, borderColor: t.line, marginTop: top ?? 0 }}>
      {options.map((o, i) => {
        const on = selected?.includes(o);
        return (
          <Pressable key={o} onPress={() => onToggle?.(o)}
            style={{ width: '50%', minHeight: 61, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderRightWidth: i % 2 === 0 ? 1 : 0, borderColor: t.line, backgroundColor: on ? 'rgba(118,43,58,0.05)' : 'transparent' }}>
            <Txt style={{ ...tx(on ? F.sansSB : F.sans, 13), color: on ? t.burgundy : t.charcoal }}>{o}</Txt>
            {on ? <Icon name="check" size={17} color={t.burgundy} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

export function Onboarding({ onDone }: { onDone: () => void }) {
  const t = useTheme();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<Record<number, string[]>>({});
  const [location, setLocation] = useState('London, United Kingdom');
  const final = step === 8;
  const toggle = (v: string) =>
    setSelected((all) => ({ ...all, [step]: all[step]?.includes(v) ? all[step].filter((x) => x !== v) : [...(all[step] || []), v] }));
  const p = { ...tx(F.sans, 13, 1.6), color: t.mute, marginBottom: 30, maxWidth: 340 } as const;

  return (
    <View style={{ flex: 1, backgroundColor: t.ivory }}>
      <TopBar onBack={step ? () => setStep(step - 1) : undefined} action={<TextBtn label="Skip" onPress={onDone} />} />
      <Progress pct={((step + 1) / 9) * 100} />
      <Screen sticky>
        <View style={{ paddingTop: 35, paddingHorizontal: 24, paddingBottom: 20 }}>
          <Txt style={{ ...tx(F.mono, 9), color: t.faint, marginBottom: 50 }}>{`0${step + 1} / 09`}</Txt>

          {step < 4 ? (
            <>
              <Eyebrow>{data[step].kicker}</Eyebrow>
              <H size={46} lh={0.93} family={F.serif} style={{ marginTop: 14, marginBottom: 14, maxWidth: 370 }}>{data[step].title}</H>
              <Txt style={p}>{data[step].copy}</Txt>
              <ChoiceGrid options={data[step].options} selected={selected[step]} onToggle={toggle} />
            </>
          ) : step === 4 ? (
            <>
              <Eyebrow>YOUR WORLD</Eyebrow>
              <H size={46} lh={0.93} family={F.serif} style={{ marginTop: 14, marginBottom: 14, maxWidth: 370 }}>Where does your work begin?</H>
              <Txt style={p}>Set a base, preferred working radius and language. Remote work stays visible.</Txt>
              <FieldLabel label="Primary location">
                <View style={{ borderBottomWidth: 1, borderColor: t.charcoal, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <Icon name="location" />
                  <TextInput value={location} onChangeText={setLocation} style={{ flex: 1, paddingVertical: 13, color: t.charcoal, ...tx(F.sansM, 14) }} />
                </View>
              </FieldLabel>
              <FieldLabel label="Preferred language" style={{ marginTop: 28 }}>
                <View style={{ borderBottomWidth: 1, borderColor: t.charcoal }}>
                  <TextInput defaultValue="English" style={{ paddingVertical: 13, color: t.charcoal, ...tx(F.sansM, 14) }} />
                </View>
              </FieldLabel>
              <ChoiceGrid top={28} options={['Local + 50 km', 'Nationwide', 'International', 'Remote']} />
            </>
          ) : step === 5 ? (
            <>
              <Eyebrow>YOUR VOICE</Eyebrow>
              <H size={46} lh={0.93} family={F.serif} style={{ marginTop: 14, marginBottom: 14, maxWidth: 370 }}>Give your practice a face.</H>
              <Txt style={p}>Add a professional photograph and a short, honest introduction. You can refine it later.</Txt>
              <Pressable style={{ height: 235, marginBottom: 25 }}>
                <Pic uri={photos.portrait} style={{ flex: 1 }} />
                <View style={{ position: 'absolute', right: 10, bottom: 10, backgroundColor: t.ivory, paddingVertical: 9, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                  <Icon name="image" size={16} /><Txt style={tx(F.sans, 9)}>Change photograph</Txt>
                </View>
              </Pressable>
              <View style={{ gap: 15, marginBottom: 20 }}>
                <Field label="Professional headline" defaultValue="Actor · Movement artist · Writer" />
                <Field label="Biography" rows={4} defaultValue="Actor and movement artist working across stage and screen, interested in physically rigorous stories that cross borders." />
              </View>
              <Pressable style={{ backgroundColor: t.slate, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 11 }}>
                <Icon name="sparkle" color="#fff" size={22} />
                <View style={{ flex: 1, gap: 4 }}>
                  <Txt style={{ ...tx(F.sansB, 10), color: '#fff' }}>Help me shape this</Txt>
                  <Txt style={{ ...tx(F.sans, 8), color: 'rgba(255,255,255,0.72)' }}>AI will only rewrite what you provide. Review before saving.</Txt>
                </View>
                <Icon name="arrow" color="#fff" size={20} />
              </Pressable>
            </>
          ) : step === 6 ? (
            <>
              <Eyebrow>YOUR WORK</Eyebrow>
              <H size={46} lh={0.93} family={F.serif} style={{ marginTop: 14, marginBottom: 14, maxWidth: 370 }}>Start with one thing you’re proud of.</H>
              <Txt style={p}>Add a portfolio image, showreel or external link now—or return after onboarding.</Txt>
              <View style={{ backgroundColor: t.surface, flexDirection: 'row', alignItems: 'center', marginBottom: 15, borderRadius: 14, overflow: 'hidden' }}>
                <Pic uri={photos.production} style={{ width: 115, height: 140 }} />
                <View style={{ flex: 1, padding: 12, gap: 7 }}>
                  <Txt style={tx(F.monoM, 7, undefined, 0.08)}>PORTFOLIO WORK · FILM</Txt>
                  <Txt style={tx(F.serif, 19)}>Notes on Falling</Txt>
                  <Txt style={{ ...tx(F.sans, 8), color: t.mute }}>Performer & co-creator · 2025</Txt>
                </View>
                <View style={{ width: 28 }}><Icon name="check" /></View>
              </View>
              <OutlineBtn grow icon="plus" label="Add another work or showreel" />
            </>
          ) : step === 7 ? (
            <>
              <Eyebrow>YOUR SIGNALS</Eyebrow>
              <H size={46} lh={0.93} family={F.serif} style={{ marginTop: 14, marginBottom: 14, maxWidth: 370 }}>Choose what reaches you.</H>
              <Txt style={p}>Keep important invitations close without adding noise.</Txt>
              <View style={{ marginTop: 30 }}>
                <Toggle label="Opportunities matching my roles" note="Jobs, auditions and commissions" initial />
                <Toggle label="Events near me" note="Festivals, screenings and workshops" initial />
                <Toggle label="Collaborator requests" note="New messages and project invitations" initial />
                <Toggle label="Meemos editorial" note="A thoughtful weekly digest" />
              </View>
            </>
          ) : (
            <>
              <Eyebrow>PROFILE PREVIEW</Eyebrow>
              <H size={46} lh={0.93} family={F.serif} style={{ marginTop: 14, marginBottom: 14, maxWidth: 370 }}>{'Ready for your\nfirst room.'}</H>
              <Txt style={p}>Roles describe what you do. Interests shape what you see. You can change both independently.</Txt>
              <View style={{ backgroundColor: '#211c20', paddingBottom: 20, borderRadius: 14, overflow: 'hidden' }}>
                <Pic uri={photos.portrait} style={{ width: '100%', height: 280 }} />
                <View style={{ paddingTop: 18, paddingHorizontal: 18 }}>
                  <Txt style={{ ...tx(F.monoM, 7, undefined, 0.08), color: '#fff' }}>ACTOR · MOVEMENT ARTIST · WRITER</Txt>
                  <Txt style={{ ...tx(F.serif, 29, undefined, -0.04), color: '#fff', marginVertical: 8 }}>Amélie Laurent</Txt>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, opacity: 0.7 }}>
                    <Icon name="location" size={13} color="#fff" /><Txt style={{ ...tx(F.sans, 8), color: '#fff' }}>{location}</Txt>
                  </View>
                </View>
              </View>
              <View style={{ flexDirection: 'row', borderWidth: 1, borderColor: t.line, marginTop: 15 }}>
                {[['ROLES', '3 professional identities'], ['INTERESTS', '7 creative worlds'], ['GOALS', 'Work, collaborate, discover']].map(([a, b], i) => (
                  <View key={a} style={{ flex: 1, paddingVertical: 12, paddingHorizontal: 8, gap: 5, borderRightWidth: i < 2 ? 1 : 0, borderColor: t.line }}>
                    <Txt style={tx(F.monoM, 7, undefined, 0.08)}>{a}</Txt>
                    <Txt style={tx(F.sansB, 8)}>{b}</Txt>
                  </View>
                ))}
              </View>
            </>
          )}
        </View>
      </Screen>
      <StickyAction>
        <PrimaryBtn label={final ? 'Enter Meemos' : 'Continue'} onPress={() => (final ? onDone() : setStep(step + 1))} />
      </StickyAction>
    </View>
  );
}
