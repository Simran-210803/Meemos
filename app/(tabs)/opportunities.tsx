import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { TextInput, View } from 'react-native';
import { Button, Chip, ChipRow, Empty, Eyebrow, EventCard, Grid, H1, H2, Muted, Screen } from '../../components/ui';
import { Text } from '../../components/Text';
import { daysLeft, typeLabel } from '../../lib/format';
import { useStore } from '../../lib/store';
import { EventType } from '../../lib/types';
import { colors } from '../../lib/theme';

const TYPES: (EventType | 'all')[] = ['all', 'audition', 'workshop', 'festival', 'competition', 'job'];
const sourceLabel = (s: string) => s === 'ai_discovered' ? 'AI-discovered · reviewed' : s === 'admin' ? 'Meemos verified' : 'Community listing';

export default function Opportunities() {
  const { events, me, aiEnabled } = useStore();
  const router = useRouter();
  const [type, setType] = useState<EventType | 'all'>('all');
  const [region, setRegion] = useState('Worldwide');
  const [query, setQuery] = useState('');
  const [freeOnly, setFreeOnly] = useState(false);
  const live = events.filter(e => e.status === 'live' && daysLeft(e.deadline) >= 0);
  const filtered = useMemo(() => live.filter(e => {
    const q = query.trim().toLowerCase();
    const text = [e.title,e.description,e.organizer,e.city,e.country,...e.tags,...e.eligibility].join(' ').toLowerCase();
    return (type === 'all' || e.type === type) && (!freeOnly || e.fee === 0) &&
      (region === 'Worldwide' || e.country.toLowerCase() === region.toLowerCase()) && (!q || text.includes(q));
  }).sort((a,b)=>daysLeft(a.deadline)-daysLeft(b.deadline)), [live,type,freeOnly,region,query]);
  const section = (t: EventType) => live.filter(e=>e.type===t).slice(0,3);
  const categories = [
    {type:'audition' as EventType, label:'Auditions', hint:'Casting calls & performance roles', icon:'🎭'},
    {type:'workshop' as EventType, label:'Workshops', hint:'Learn from working artists', icon:'🎬'},
    {type:'festival' as EventType, label:'Festivals', hint:'Theatre & cinema festivals', icon:'🏆'},
    {type:'competition' as EventType, label:'Competitions', hint:'Showcase your creative work', icon:'✨'},
    {type:'job' as EventType, label:'Creative jobs', hint:'Paid roles & opportunities', icon:'🎟️'},
  ];
  return <Screen>
    <View style={{gap:5}}>
      <Eyebrow>The creative industry, connected</Eyebrow>
      <H1>What's happening on stage?</H1>
      <Muted>Discover auditions, workshops, festivals, competitions and creative work — in your city or anywhere in the world.</Muted>
    </View>
    <View style={{backgroundColor:colors.card,borderColor:colors.line,borderWidth:1,borderRadius:14,paddingHorizontal:14,paddingVertical:4}}>
      <TextInput value={query} onChangeText={setQuery} placeholder="Search opportunities, skills, organisers…" placeholderTextColor={colors.muted} style={{color:colors.ink,fontSize:15,minHeight:48,outlineStyle:'none' as any}} />
    </View>
    <View style={{gap:8}}>
      <Muted>Explore by category</Muted>
      <Grid>{categories.map(c=><View key={c.type} style={{backgroundColor:colors.card,borderWidth:1,borderColor:colors.line,borderRadius:14,padding:14,gap:5}}>
        <Text style={{fontSize:24}}>{c.icon}</Text><Text style={{fontWeight:'700',color:colors.ink}}>{c.label}</Text><Muted>{c.hint}</Muted>
        <Button small kind="ghost" label={`Explore ${c.label.toLowerCase()}`} onPress={()=>{setType(c.type);setRegion('Worldwide');}} />
      </View>)}</Grid>
    </View>
    <View style={{gap:8}}>
      <H2>Find your next opportunity</H2>
      <ChipRow>{['Worldwide','India','United Kingdom','United States','Canada','Australia'].map(x=><Chip key={x} label={x} active={region===x} onPress={()=>setRegion(x)}/>)}</ChipRow>
      <ChipRow>{TYPES.map(t=><Chip key={t} label={t==='all'?'All':typeLabel[t]+'s'} active={type===t} onPress={()=>setType(t)}/>)}</ChipRow>
      <Chip label="Free opportunities" active={freeOnly} onPress={()=>setFreeOnly(!freeOnly)} />
      <Muted>{filtered.length} open {filtered.length===1?'opportunity':'opportunities'} · {region}</Muted>
      {filtered.length ? <Grid>{filtered.map(e=><View key={e.id} style={{gap:5}}><EventCard event={e}/><Muted>{sourceLabel(e.source)}{e.sourceUrl ? ' · Source link available' : ''}</Muted></View>)}</Grid> : <Empty title="No matching opportunities yet" hint="Try Worldwide, remove a filter, or check back as new listings are reviewed and published."/>}
    </View>
    {type==='all' && !query && !freeOnly && region==='Worldwide' ? <View style={{gap:8}}>
      <H2>Explore what's on</H2>
      {(['audition','workshop','festival','competition','job'] as EventType[]).map(t=>{
        const items=section(t); if(!items.length)return null;
        return <View key={t} style={{gap:8}}><View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><H2>{typeLabel[t]}s</H2><Button small kind="ghost" label="See all" onPress={()=>setType(t)}/></View><Grid>{items.map(e=><EventCard key={e.id} event={e}/>)}</Grid></View>;
      })}
    </View>:null}
    <View style={{backgroundColor:colors.velvetSoft,borderRadius:14,padding:16,gap:8}}>
      <H2>Have an opportunity to share?</H2><Muted>Organisers and community members can submit auditions, workshops and events. Community submissions are reviewed before publication.</Muted>
      <View style={{alignItems:'flex-start'}}><Button label="Post an opportunity" icon="add" onPress={()=>router.push('/new-listing')}/></View>
      {aiEnabled?<Muted>✨ Use AI-assisted extraction in the submission form to turn an announcement into structured listing details.</Muted>:null}
    </View>
  </Screen>;
}
