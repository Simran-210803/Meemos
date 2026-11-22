import React from 'react';
import { Image, ImageStyle, StyleProp, View, ViewStyle } from 'react-native';

/** Remote photo with a warm placeholder tone while it loads. */
export function Pic({ uri, style, round, radius, pos }: {
  uri: string; style?: StyleProp<ViewStyle>; round?: boolean; radius?: number; pos?: 'top' | 'center';
}) {
  return (
    <View style={[{ backgroundColor: '#d8d0c7', overflow: 'hidden', borderRadius: round ? 999 : radius ?? 0 }, style]}>
      <Image source={{ uri }} resizeMode="cover" style={[{ width: '100%', height: '100%' } as ImageStyle]} />
    </View>
  );
}
