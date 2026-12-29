// Illustrated funny animal/mascot meme cards for 1:1 sentence-matched meme quizzes.
// Each template renders its language-specific animal illustration (falling back to zh panda) + bold overlay symbol (=, ≠, >, 🔥, ❌, 💤).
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
  overlaySymbol,
  nl,
}: {
  lang?: LangCode;
  templateId: MemeTemplateId;
  overlaySymbol?: MemeOverlaySymbol;
  nl: NL;
}) {
  const tpl = MEME_TEMPLATES[templateId];
  const sym = overlaySymbol ?? tpl.overlaySymbol;
  const { src, animalLang } = memeImageFor(lang, templateId);
  return (
    <View
      style={{
        backgroundColor: tpl.accentBg,
        borderWidth: 2,
        borderColor: tpl.accentBorder,
        borderRadius: 20,
        padding: 12,
        alignItems: 'center',
        width: '100%',
        ...shadow,
      }}
    >
      <View style={{ width: '100%', maxWidth: 360, position: 'relative' }}>
        <Image
          source={src}
          style={{ width: '100%', aspectRatio: 16 / 9, borderRadius: 14 }}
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
            borderWidth: 2,
            borderColor: '#fff',
          }}
        >
          <Text style={{ color: '#fff', fontSize: 18, fontWeight: '900' }}>{sym}</Text>
        </View>
      </View>
      <Text style={{ marginTop: 8, fontSize: 12.5, fontWeight: '700', color: C.text, textAlign: 'center' }}>
        {memeSceneCaption(templateId, animalLang, nl)}
      </Text>
    </View>
  );
}
