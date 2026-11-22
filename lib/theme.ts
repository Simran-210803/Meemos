// Brand tokens taken from the original Meemos design (ivory / charcoal / burgundy / brass).
export const colors = {
  ink: '#211C20',          // charcoal: nav bars, auth screens, logo tiles
  inkSoft: '#30272C',
  text: '#211C20',
  paper: '#F5F0E8',        // ivory page background
  card: '#FFFFFF',
  velvet: '#762B3A',       // burgundy: buttons, links, active states
  velvetSoft: '#EADDD9',
  brass: '#C18A4A',        // accents / icons / dots (on dark surfaces too)
  brassText: '#8A5A00',    // brass-toned TEXT on light surfaces (passes contrast)
  brassSoft: '#F0E4D2',
  slate: '#34495E',        // secondary buttons / secondary colour
  rose: '#B98A8F',         // supporting accent (non-text)
  sand: '#E7DED2',         // Paper Sand: secondary surface
  muted: '#625B57',
  line: '#DCD3C8',
  ok: '#216E52',
  okSoft: '#DFEBE3',
  warn: '#8A5A00',
  warnSoft: '#F3E6CC',
  error: '#B42318',
  errorSoft: '#F6E1DE',
  info: '#285D83',
  infoSoft: '#DEE9F0',
};

/** Dark-mode tokens from the brand guidelines (ready for a theme switch; screens currently render in light mode). */
export const darkColors: typeof colors = {
  ...colors,
  ink: '#211C20',
  inkSoft: '#30272C',
  text: '#F5F0E8',
  paper: '#171416',
  card: '#211C20',
  velvet: '#A64A5A',
  velvetSoft: '#3A2329',
  brassText: '#E6B566',
  brassSoft: '#30272C',
  slate: '#34495E',
  sand: '#30272C',
  muted: '#C5B9B0',
  line: '#494044',
  ok: '#75B7A8',
  okSoft: '#1F332D',
  warn: '#E6B566',
  warnSoft: '#3A2E17',
  error: '#F28B82',
  errorSoft: '#3D2220',
  info: '#8CC8ED',
  infoSoft: '#1D2F3B',
};
export const darkLink = '#D9A0A7'; // links / active elements in dark mode

export const typeColor: Record<string, string> = {
  audition: '#762B3A',
  festival: '#8A5A00',
  competition: '#285D83',
  workshop: '#34495E',
  job: '#216E52',
};

// Manrope (UI) · Instrument Serif (headings) · IBM Plex Mono (metadata)
export const fonts = {
  display: 'InstrumentSerif_400Regular',
  displayBold: 'InstrumentSerif_400Regular',
  displayItalic: 'InstrumentSerif_400Regular_Italic',
  body: 'Manrope_400Regular',
  regularM: 'Manrope_500Medium',
  medium: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
  extraBold: 'Manrope_800ExtraBold',
  mono: 'IBMPlexMono_400Regular',
  monoM: 'IBMPlexMono_500Medium',
};

export const serif = fonts.display;
export const radius = { sm: 10, md: 16, lg: 22, pill: 999 };
