import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useEffect, useState } from 'react';
import { BackHandler, Pressable, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Auth } from './Auth';
import { Screen as ScreenId, navItems } from './data';
import { Activity, Applicants, Applications, ApplyFlow, AiAssistant, Chat, Community, Create, Network, ProjectDetail, Saved } from './Flows';
import { EventDetail, Events, OpportunityDetail, Opportunities } from './EventsOpps';
import { Discover, Home } from './HomeDiscover';
import { Icon, Txt } from './kit';
import { Onboarding } from './Onboarding';
import { EditProfile, Organization, OrganizationCreate, PortfolioManager, Professional, Profile, Settings } from './Profiles';
import { F, ThemeProvider, darkTheme, light, tx } from './theme';

const tabIds = navItems.map((n) => n.id);

function BottomNav({ current, navigate }: { current: ScreenId; navigate: (s: ScreenId) => void }) {
  const ins = useSafeAreaInsets();
  return (
    <View accessibilityRole="tablist" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 77 + ins.bottom, paddingBottom: ins.bottom, flexDirection: 'row', backgroundColor: 'rgba(33,28,32,0.98)' }}>
      {navItems.map((item) => {
        const on = current === item.id;
        return (
          <Pressable key={item.id} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={item.label} onPress={() => navigate(item.id)}
            style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 5 }}>
            {on && <View style={{ position: 'absolute', top: 0, width: 19, height: 2, backgroundColor: '#C18A4A' }} />}
            <Icon name={item.icon} size={20} color={on ? '#F5F0E8' : 'rgba(245,240,232,0.6)'} />
            <Txt style={{ ...tx(F.sans, 12), color: on ? '#F5F0E8' : 'rgba(245,240,232,0.6)' }}>{item.label}</Txt>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function App() {
  const [stack, setStack] = useState<ScreenId[]>(['auth']);
  const [dark, setDark] = useState(false);
  const { width } = useWindowDimensions();
  const ins = useSafeAreaInsets();
  const screen = stack[stack.length - 1];
  const theme = dark ? darkTheme : light;

  const navigate = useCallback((next: ScreenId) => {
    setStack((s) => {
      if (next === 'auth' || next === 'onboarding' || tabIds.includes(next)) return [next]; // sign-out / tab switch resets history
      if (s[s.length - 1] === next) return s;
      return [...s, next];
    });
  }, []);

  // Android hardware back → previous screen
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length > 1) { setStack((s) => s.slice(0, -1)); return true; }
      return false;
    });
    return () => sub.remove();
  }, [stack.length]);

  const showNav = tabIds.includes(screen);
  const shellW = Math.min(width, 480);
  const fabRight = Math.max(16, shellW / 2 - Math.min(198, 0.41 * width));

  let body: React.ReactNode;
  switch (screen) {
    case 'auth': body = <Auth onStart={() => navigate('onboarding')} onDemo={() => navigate('home')} />; break;
    case 'onboarding': body = <Onboarding onDone={() => navigate('home')} />; break;
    case 'home': body = <Home navigate={navigate} />; break;
    case 'discover': body = <Discover navigate={navigate} />; break;
    case 'events': body = <Events navigate={navigate} />; break;
    case 'opportunities': body = <Opportunities navigate={navigate} />; break;
    case 'profile': body = <Profile navigate={navigate} />; break;
    case 'professional': body = <Professional navigate={navigate} />; break;
    case 'event': body = <EventDetail navigate={navigate} />; break;
    case 'opportunity': body = <OpportunityDetail navigate={navigate} />; break;
    case 'create': body = <Create navigate={navigate} />; break;
    case 'settings': body = <Settings navigate={navigate} dark={dark} onToggleTheme={() => setDark(!dark)} />; break;
    case 'activity': body = <Activity navigate={navigate} />; break;
    case 'saved': body = <Saved navigate={navigate} />; break;
    case 'applications': body = <Applications navigate={navigate} />; break;
    case 'project': body = <ProjectDetail navigate={navigate} />; break;
    case 'applicants': body = <Applicants navigate={navigate} />; break;
    case 'apply': body = <ApplyFlow navigate={navigate} />; break;
    case 'organization': body = <Organization navigate={navigate} />; break;
    case 'editProfile': body = <EditProfile navigate={navigate} />; break;
    case 'portfolio': body = <PortfolioManager navigate={navigate} />; break;
    case 'organizationCreate': body = <OrganizationCreate navigate={navigate} />; break;
    case 'network': body = <Network navigate={navigate} />; break;
    case 'chat': body = <Chat navigate={navigate} />; break;
    case 'community': body = <Community navigate={navigate} />; break;
    case 'ai': body = <AiAssistant navigate={navigate} />; break;
  }

  return (
    <ThemeProvider value={theme}>
      <View style={{ flex: 1, backgroundColor: theme.page, alignItems: 'center' }}>
        <View style={{ flex: 1, width: '100%', maxWidth: 480, backgroundColor: theme.ivory, overflow: 'hidden' }}>
          <StatusBar style={dark ? 'light' : 'dark'} />
          <View key={screen} style={{ flex: 1 }}>{body}</View>
          {showNav && (
            <>
              <BottomNav current={screen} navigate={navigate} />
              <Pressable accessibilityRole="button" accessibilityLabel="Create" onPress={() => navigate('create')}
                style={{ position: 'absolute', right: fabRight, bottom: 65 + ins.bottom, width: 48, height: 48, borderRadius: 24, backgroundColor: theme.btn, alignItems: 'center', justifyContent: 'center', shadowColor: '#211C20', shadowOpacity: 0.3, shadowRadius: 9, shadowOffset: { width: 0, height: 7 }, elevation: 6 }}>
                <Icon name="plus" size={24} color="#fff" />
              </Pressable>
            </>
          )}
        </View>
      </View>
    </ThemeProvider>
  );
}
