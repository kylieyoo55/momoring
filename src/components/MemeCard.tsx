// Illustrated funny animal/mascot meme cards for strictly 1:1 sentence-matched meme quizzes.
// Supports both legacy mascot scenes (MEME_TEMPLATES) and the new Cat & Dog collection (CAT_DOG_MEMES).
// Optional floating Play + 0.7x Snail audio buttons match HelloChinese's interactive meme cards.
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import type { NL } from '../content';
import { CAT_DOG_MEMES } from '../lib/catDogMemes';
import { MEME_TEMPLATES, memeSceneCaption } from '../lib/memeLibrary';
import type { CatDogMemeId, LangCode, LegacyMemeTemplateId, MemeOverlaySymbol, MemeTemplateId } from '../lib/upgradeTypes';
import { memeImageFor } from '../memeImages';
import { C, shadow } from '../theme';

export function MemeCard({
  lang = 'zh',
  templateId,
  imageSource,
  overlaySymbol,
  captionOverride,
  onPlay,
  onPlaySlow,
  nl,
}: {
  lang?: LangCode;
  templateId: MemeTemplateId;
  imageSource?: string | number;
  overlaySymbol?: MemeOverlaySymbol;
  captionOverride?: string;
  onPlay?: () => void;
  onPlaySlow?: () => void;
  nl: NL;
}) {
  const isCatDog = templateId in CAT_DOG_MEMES;
  const tpl = isCatDog
    ? CAT_DOG_MEMES[templateId as CatDogMemeId]
    : MEME_TEMPLATES[templateId as LegacyMemeTemplateId];
  if (!tpl) return null;
  const sym = overlaySymbol ?? tpl.overlaySymbol;
  const resolved = imageSource ?? memeImageFor(lang, templateId).src;
  if (resolved == null) return null;
  const source = typeof resolved === 'string' ? { uri: resolved } : resolved;
  const caption = captionOverride || memeSceneCaption(templateId, lang, nl);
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
        {onPlay || onPlaySlow ? (
          <View style={{ position: 'absolute', right: 8, bottom: 8, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            {onPlaySlow ? (
              <Pressable
                onPress={onPlaySlow}
                accessibilityLabel="Play slowly"
                style={{
                  height: 34,
                  paddingHorizontal: 10,
                  borderRadius: 17,
                  backgroundColor: 'rgba(255,255,255,0.94)',
                  borderWidth: 2,
                  borderColor: '#BDE8CE',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontSize: 12.5, fontWeight: '900', color: '#1E8E57' }}>🐢 0.7x</Text>
              </Pressable>
            ) : null}
            {onPlay ? (
              <Pressable
                onPress={onPlay}
                accessibilityLabel="Play audio"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: C.coral,
                  borderWidth: 2,
                  borderColor: '#fff',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="volume-high" size={18} color="#fff" />
              </Pressable>
            ) : null}
          </View>
        ) : null}
      </View>
      <Text style={{ marginTop: 8, fontSize: 12.5, fontWeight: '800', color: C.text, textAlign: 'center' }}>
        {caption}
      </Text>
    </View>
  );
}
