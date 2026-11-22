import React, { createContext, useContext } from 'react';
import type { TextStyle } from 'react-native';

/**
 * Meemos brand tokens (brand guidelines, light + dark).
 * `burgundy` is the accent used for TEXT / icons / active states (links: #762B3A light, #D9A0A7 dark).
 * `btn` is the primary-button FILL (#762B3A light, #A64A5A dark).
 * Brass (#C18A4A) and Muted Rose (#B98A8F) fail AA as text, so they are used for non-text accents only;
 * use `brassText` when brass-toned text is needed.
 */
export const light = {
  isDark: false,
  ivory: '#F5F0E8',      // page background
  charcoal: '#211C20',   // primary text
  line: '#DCD3C8',       // borders / dividers
  surface: '#FFFFFF',    // cards
  surface2: '#E7DED2',   // Paper Sand — secondary surface
  sec: '#625B57',        // secondary text
  mute: '#625B57',       // (all former light greys map here — AA on every surface)
  faint: '#625B57',
  burgundy: '#762B3A',   // links / active (text, icons)
  btn: '#762B3A',        // primary button
  btnPressed: '#5D202D',
  brass: '#C18A4A',
  brassText: '#8A5A00',
  slate: '#34495E',      // secondary button / secondary colour
  rose: '#B98A8F',
  success: '#216E52',
  warn: '#8A5A00',
  error: '#B42318',
  info: '#285D83',
  green: '#216E52',
  ink: '#211C20',        // always-dark surfaces (nav bar, logo tiles)
  page: '#F5F0E8',
};
export type Theme = typeof light;

export const darkTheme: Theme = {
  ...light,
  isDark: true,
  ivory: '#171416',
  charcoal: '#F5F0E8',
  line: '#494044',
  surface: '#211C20',
  surface2: '#30272C',   // elevated surface
  sec: '#C5B9B0',
  mute: '#C5B9B0',
  faint: '#C5B9B0',
  burgundy: '#D9A0A7',   // links / active in dark
  btn: '#A64A5A',
  btnPressed: '#8C3A49',
  brassText: '#E6B566',
  success: '#75B7A8',
  warn: '#E6B566',
  error: '#F28B82',
  info: '#8CC8ED',
  green: '#75B7A8',
  page: '#171416',
};

const Ctx = createContext<Theme>(light);
export const ThemeProvider = Ctx.Provider;
export const useTheme = () => useContext(Ctx);

/** Font families (loaded in app/_layout.tsx). */
export const F = {
  sans: 'Manrope_400Regular',
  sansM: 'Manrope_500Medium',
  sansSB: 'Manrope_600SemiBold',
  sansB: 'Manrope_700Bold',
  sansXB: 'Manrope_800ExtraBold',
  serif: 'InstrumentSerif_400Regular',
  serifI: 'InstrumentSerif_400Regular_Italic',
  mono: 'IBMPlexMono_400Regular',
  monoM: 'IBMPlexMono_500Medium',
};

/** CSS-like type helper: tx(family, px, lineHeightRatio?, letterSpacingEm?) */
export const tx = (family: string, rawSize: number, lh?: number, ls?: number): TextStyle => {
  // Android scale: metadata/labels >= 11sp, secondary text >= 12sp (brand guidelines)
  const size = Math.max(rawSize, family.startsWith('IBMPlex') ? 11 : 12);
  return {
  fontFamily: family,
  fontSize: size,
  ...(lh ? { lineHeight: Math.round(size * lh * 100) / 100 } : null),
  ...(ls ? { letterSpacing: size * ls } : null),
  };
};
