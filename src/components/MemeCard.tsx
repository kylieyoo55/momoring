// Illustrated funny animal/mascot meme cards for strictly 1:1 sentence-matched meme quizzes.
// Only rendered when an item carries an explicit `memeImageUrl` and `memeTag` (no random or cross-language fallback).
import React from 'react';
import { Image, Text, View } from 'react-native';
import type { NL } from '../content';
import { MEME_TEMPLATES, memeSceneCaption } from '../lib/memeLibrary';
import type { LangCode, MemeOverlaySymbol, MemeTemplateId } from '../lib/upgradeTypes';
import { memeImageFor } from '../memeImages';
import { C, shadow } from '../theme';

export function MemeCard({
  lang = 'zh',
  templateId,
  imageSource,
  overlaySymbol,
  nl,
}: {
  lang?: LangCode;
  templateId: MemeTemplateId;
  imageSource?: string | number;
  overlaySymbol?: MemeOverlaySymbol;
  nl: NL;
}) {
  const tpl = MEME_TEMPLATES[templateId];
  if (!tpl) return null;
  const sym = overlaySymbol ?? tpl.overlaySymbol;
  const resolved = imageSource ?? memeImageFor(lang, templateId).src;
  if (resolved == null) return null;
  const source = typeof resolved === 'string' ? { uri: resolved } : resolved;
  return (
    <View
      style={{
        backgroundColor: tpl.accentBg,
        borderWidth: 2,
        borderColor: tpl.accentBorder,
        borderBottomWidth: 4.5,
        borderBottomColor: tpl.accentBorder,
        borderRadius: 22,
        padding: 12,
        alignItems: 'center',
        width: '100%',
        ...shadow,
      }}
    >
      <View style={{ width: '100%', maxWidth: 360, position: 'relative' }}>
        <Image
          source={source}
          style={{ width: '100%', aspectRatio: 16 / 9, borderRadius: 15 }}
          resizeMode="cover"
        />
        <View
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            minWidth: 38,
            height: 38,
            borderRadius: 19,
            backgroundColor: tpl.badgeColor,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 8,
            borderWidth: 2.5,
            borderColor: '#fff',
          }}
        >
          <Text style={{ color: '#fff', fontSize: 18, fontWeight: '900' }}>{sym}</Text>
        </View>
      </View>
      <Text style={{ marginTop: 8, fontSize: 12.5, fontWeight: '800', color: C.text, textAlign: 'center' }}>
        {memeSceneCaption(templateId, lang, nl)}
      </Text>
    </View>
  );
}
