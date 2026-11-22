import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Chip, ChipRow, Eyebrow, H1, H2, Muted, Screen, Button, Empty } from '../../components/ui';
import { Text } from '../../components/Text';
import { useStore } from '../../lib/store';
import { useAuth } from '../../lib/auth';
import { colors } from '../../lib/theme';

const titles: Record<string,string> = { network:'Your creative network', messages:'Messages', community:'The community stage', ai:'Meemos AI assistant', activity:'Your activity', saved:'Saved for later', applications:'Your applications', portfolio:'Your portfolio', organization:'Your organisation', settings:'Settings' };
const subtitles: Record<string,string> = { network:'Find collaborators, meet creative professionals and grow your circle.', messages:'Keep conversations with collaborators and creative teams together.', community:'Share work in progress, ideas and moments from your creative practice.', ai:'Explore opportunities and get help navigating the creative ecosystem.', activity:'A record of updates and actions across your Meemos account.', saved:'The opportunities you have bookmarked.', applications:'Track the opportunities you have applied to.', portfolio:'Bring your projects and selected work into one place.', organization:'Manage the creative organisation you represent.', settings:'Manage your account and app preferences.' };
const demoPeople = [{name:'Amara Okafor',role:'Director · Playwright',city:'London'},{name:'Luca Ferri',role:'Cinematographer',city:'Milan'},{name:'Nadia Sayeed',role:'Movement Director',city:'Berlin'}];
const demoPosts = [{name:'Amara Okafor',role:'Theatre Director',body:'We are developing a new movement-led production and looking to connect with artists exploring physical storytelling.',tag:'Collaboration'},{name:'Luca Ferri',role:'Cinematographer',body:'A few frames from our latest independent short. Grateful for the crew who brought this story to life.',tag:'Behind the scenes'}];

export default function FeatureHub({forcedSection}:{forcedSection?:string}={}) {
 const params=useLocalSearchParams<{section:string}>(); const key=forcedSection??params.section??'network'; const router=useRouter();
 const {people,events,savedIds,applications,projects,toggleSave}=useStore(); const {signOut}=useAuth();
 const [query,setQuery]=useState(''); const [draft,setDraft]=useState(''); const [result,setResult]=useState(''); const [liked,setLiked]=useState<number[]>([]); const [filter,setFilter]=useState('All');
 const go=(s:string)=>router.push(`/${s}` as any);
 const list=(people.length?people.filter(p=>!p.suspended).map(p=>({name:p.name,role:p.roles?.join(' · ')||'Creative professional',city:p.city||'Location not set'})):demoPeople).filter(p=>`${p.name} ${p.role} ${p.city}`.toLowerCase().includes(query.toLowerCase()));
 const saved=events.filter(e=>savedIds.includes(e.id)); const applied=applications.map(a=>({a,e:events.find(e=>e.id===a.eventId)})).filter(x=>x.e);
 const posts=demoPosts.filter(p=>filter==='All'||p.tag===filter);
 const Action=({icon,label,to}:{icon:any;label:string;to:string})=><Pressable onPress={()=>go(to)} style={{flexDirection:'row',alignItems:'center',gap:10,paddingVertical:12,borderBottomWidth:1,borderColor:colors.line}}><Ionicons name={icon} size={19} color={colors.velvet}/><Text style={{color:colors.text,flex:1,fontWeight:'600'}}>{label}</Text><Ionicons name="chevron-forward" size={17} color={colors.muted}/></Pressable>;
 return <Screen>
  <Pressable onPress={()=>router.back()} style={{flexDirection:'row',alignItems:'center',gap:6}}><Ionicons name="arrow-back" size={19} color={colors.velvet}/><Text style={{color:colors.velvet,fontWeight:'700'}}>Back</Text></Pressable>
  <View style={{gap:7}}><Eyebrow>MEEMOS · CREATIVE ECOSYSTEM</Eyebrow><H1>{titles[key]??'Meemos'}</H1><Muted>{subtitles[key]??'Explore the Meemos creative ecosystem.'}</Muted></View>
  {key==='network'&&<>
   <TextInput value={query} onChangeText={setQuery} placeholder="Search people, roles or locations" placeholderTextColor={colors.muted} style={{padding:14,borderWidth:1,borderColor:colors.line,borderRadius:13,backgroundColor:colors.card,color:colors.text}}/>
   <ChipRow><Chip label="All" active={filter==='All'} onPress={()=>setFilter('All')}/><Chip label="Directors" active={filter==='Directors'} onPress={()=>setFilter('Directors')}/><Chip label="Performers" active={filter==='Performers'} onPress={()=>setFilter('Performers')}/></ChipRow>
   {list.map(p=><Card key={p.name} style={{flexDirection:'row',alignItems:'center',gap:12}}><View style={{width:46,height:46,borderRadius:23,backgroundColor:colors.velvetSoft,alignItems:'center',justifyContent:'center'}}><Text style={{color:colors.velvet,fontWeight:'800'}}>{p.name.split(' ').map(x=>x[0]).join('')}</Text></View><View style={{flex:1,gap:3}}><Text style={{fontWeight:'700',color:colors.text}}>{p.name}</Text><Muted>{p.role} · {p.city}</Muted></View><Button small kind="secondary" label="View" onPress={()=>{const p0=people.find(x=>x.name===p.name);if(p0)router.push(`/person/${p0.id}` as any)}}/></Card>)}
  </>}
  {key==='messages'&&<>
   <Card><Eyebrow>CONVERSATIONS</Eyebrow><H2>Keep the conversation moving.</H2><Muted>Messaging interface preview. Live delivery requires a messaging backend.</Muted></Card>
   {demoPeople.map((p,i)=><Pressable key={p.name} onPress={()=>setDraft(`Hi ${p.name.split(' ')[0]}, I'd like to connect about a creative collaboration.`)} style={{flexDirection:'row',alignItems:'center',gap:12,paddingVertical:13,borderBottomWidth:1,borderColor:colors.line}}><View style={{width:44,height:44,borderRadius:22,backgroundColor:colors.sand,alignItems:'center',justifyContent:'center'}}><Text style={{fontWeight:'700',color:colors.velvet}}>{p.name.split(' ').map(x=>x[0]).join('')}</Text></View><View style={{flex:1}}><Text style={{fontWeight:'700',color:colors.text}}>{p.name}</Text><Muted>{p.role}</Muted></View><Muted>{i===0?'10:42':'Yesterday'}</Muted></Pressable>)}
   <H2>Message draft</H2><TextInput value={draft} onChangeText={setDraft} multiline placeholder="Write a message..." placeholderTextColor={colors.muted} style={{minHeight:90,padding:13,borderRadius:12,borderWidth:1,borderColor:colors.line,backgroundColor:colors.card,color:colors.text,textAlignVertical:'top'}}/><Button label="Save draft locally" icon="create-outline" disabled={!draft.trim()} onPress={()=>{setResult(draft);setDraft('')}}/>{result?<Card><Muted>Saved draft · not delivered</Muted><Text style={{color:colors.text}}>{result}</Text></Card>:null}
  </>}
  {key==='community'&&<>
   <Card><Eyebrow>YOUR CREATIVE SPACE</Eyebrow><H2>What are you making?</H2><Muted>Share a thought, work-in-progress or creative milestone.</Muted><Button label="Draft a post" icon="add" onPress={()=>setDraft('')}/></Card>
   <ChipRow><Chip label="All" active={filter==='All'} onPress={()=>setFilter('All')}/><Chip label="Collaboration" active={filter==='Collaboration'} onPress={()=>setFilter('Collaboration')}/><Chip label="Behind the scenes" active={filter==='Behind the scenes'} onPress={()=>setFilter('Behind the scenes')}/></ChipRow>
   {posts.map((p,i)=><Card key={p.name} style={{gap:10}}><Text style={{fontWeight:'700',color:colors.text}}>{p.name} · {p.role}</Text><Text style={{color:colors.text,lineHeight:22}}>{p.body}</Text><Chip label={p.tag} tone="velvet"/><View style={{flexDirection:'row',gap:20}}><Pressable onPress={()=>setLiked(x=>x.includes(i)?x.filter(n=>n!==i):[...x,i])}><Text style={{color:colors.velvet}}>{liked.includes(i)?'♥ Liked':'♡ Like'}</Text></Pressable><Pressable onPress={()=>setDraft(`Comment on ${p.name}'s post`)}><Muted>Comment</Muted></Pressable></View></Card>)}
   {draft!==''?<Card><Muted>Post/comment draft</Muted><Text style={{color:colors.text}}>{draft}</Text><Button small kind="ghost" label="Clear" onPress={()=>setDraft('')}/></Card>:null}
  </>}
  {key==='ai'&&<>
   <Card><Ionicons name="sparkles" color={colors.brass} size={22}/><H2>How can I help your practice?</H2><Muted>Ask about finding opportunities, presenting your portfolio or navigating Meemos.</Muted></Card>
   <TextInput value={query} onChangeText={setQuery} multiline placeholder="Ask Meemos..." placeholderTextColor={colors.muted} style={{minHeight:80,padding:13,borderWidth:1,borderColor:colors.line,borderRadius:12,backgroundColor:colors.card,color:colors.text,textAlignVertical:'top'}}/>
   <Button label="Get suggestions" icon="sparkles" onPress={()=>setResult(query.trim()?`Try searching opportunities and creative professionals related to “${query.trim()}”. Review each listing before applying.`:'Try asking: Find auditions for performers, improve my profile, or discover collaborators.')}/>
   {result?<Card><Eyebrow>ASSISTANT SUGGESTION</Eyebrow><Text style={{color:colors.text,lineHeight:22}}>{result}</Text></Card>:null}
   {['Find auditions for performers','How can I improve my profile?','Find collaborators in my city'].map(q=><Button key={q} kind="ghost" label={q} onPress={()=>setQuery(q)}/>)}
  </>}
  {key==='saved'&&(saved.length?saved.map(e=><Card key={e.id}><Text style={{fontWeight:'700',color:colors.text}}>{e.title}</Text><Muted>{e.organizer} · {e.city}</Muted><Button small kind="ghost" label="Remove saved item" onPress={()=>toggleSave(e.id)}/></Card>):<Empty title="Nothing saved yet" hint="Bookmark opportunities to return to them here."/>)}
  {key==='applications'&&(applied.length?applied.map(({a,e})=><Card key={a.id}><Text style={{fontWeight:'700',color:colors.text}}>{e!.title}</Text><Muted>{e!.organizer} · Submitted {a.createdAt.slice(0,10)}</Muted><Chip label="Submitted" tone="ok"/></Card>):<Empty title="No applications yet" hint="Your applications will appear here."/>)}
  {key==='portfolio'&&<><Button label="Add a project" icon="add" onPress={()=>router.push('/new-project' as any)}/>{projects.length?projects.map(p=><Card key={p.id}><Text style={{fontWeight:'700',color:colors.text}}>{p.title}</Text><Muted>{p.description}</Muted></Card>):<Empty title="Your portfolio starts here" hint="Add projects to showcase selected creative work."/>}</>}
  {key==='organization'&&<Card><H2>Bring your creative team together.</H2><Muted>Create an organisation profile to represent your studio, company or collective. Organisation management needs a connected organisation API.</Muted><Button label="Organisation setup" icon="business-outline" onPress={()=>setResult('Organisation setup requires organisation endpoints in the backend.')}/>{result?<Muted>{result}</Muted>:null}</Card>}
  {key==='activity'&&<><Card><H2>Recent account activity</H2><Muted>Quick overview of your Meemos activity.</Muted></Card><Action icon="bookmark-outline" label={`${savedIds.length} saved opportunities`} to="saved"/><Action icon="document-text-outline" label={`${applications.length} applications`} to="applications"/><Action icon="briefcase-outline" label={`${projects.length} portfolio projects`} to="portfolio"/></>}
  {key==='settings'&&<><Action icon="color-palette-outline" label="Appearance and theme" to="(tabs)/profile"/><Action icon="person-outline" label="Edit profile" to="edit-profile"/><Action icon="notifications-outline" label="Notifications" to="activity"/><Button kind="ghost" label="Sign out" icon="log-out-outline" onPress={async()=>{await signOut();router.replace('/login' as any)}}/></>}
  <View style={{gap:8,marginTop:12}}><Eyebrow>EXPLORE MEEMOS</Eyebrow><View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>{Object.keys(titles).filter(x=>x!==key).map(x=><Chip key={x} label={titles[x]} onPress={()=>go(x)}/>)}</View></View>
 </Screen>;
}
