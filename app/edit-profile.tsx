import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Field } from '../components/Field';
import { Button, Notice, Screen } from '../components/ui';
import { useStore } from '../lib/store';

const list = (s: string) => s.split(',').map((x) => x.trim()).filter(Boolean);

export default function EditProfile() {
  const { me, updateMyProfile } = useStore();
  const router = useRouter();
  const [name, setName] = useState(me?.name === 'Unnamed member' ? '' : me?.name ?? '');
  const [roles, setRoles] = useState(me?.roles.join(', ') ?? '');
  const [city, setCity] = useState(me?.city ?? '');
  const [bio, setBio] = useState(me?.bio ?? '');
  const [skills, setSkills] = useState(me?.skills.join(', ') ?? '');
  const [interests, setInterests] = useState(me?.interests.join(', ') ?? '');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setError('');
    if (name.trim().length < 2) return setError('Enter your full name.');
    if (bio.length > 600) return setError('Keep your bio under 600 characters.');
    setBusy(true);
    const e = await updateMyProfile({ name: name.trim(), roles: list(roles), city: city.trim(), bio: bio.trim(), skills: list(skills), interests: list(interests) });
    setBusy(false);
    if (e) setError(e); else router.back();
  };

  return (
    <Screen max={640}>
      {error ? <Notice text={error} /> : null}
      <Field label="Full name" value={name} onChangeText={setName} />
      <Field label="What you do" value={roles} onChangeText={setRoles} placeholder="Actor, Director" hint="Separate with commas." />
      <Field label="City" value={city} onChangeText={setCity} placeholder="Raipur" />
      <Field label="Bio" value={bio} onChangeText={setBio} multiline placeholder="Your experience, the kind of work you want, languages." />
      <Field label="Skills" value={skills} onChangeText={setSkills} placeholder="Voice, Street theatre, Lighting design" hint="Separate with commas." />
      <Field label="Interests" value={interests} onChangeText={setInterests} placeholder="audition, workshop, short film" hint="Used to recommend opportunities. Separate with commas." />
      <Button label="Save changes" onPress={save} loading={busy} />
    </Screen>
  );
}
