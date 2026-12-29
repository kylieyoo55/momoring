// Illustrated funny animal/mascot meme cards for 1:1 sentence-matched meme quizzes.
// Each template renders its exact iconic situation + bold overlay symbol (=, ≠, >, 🔥, ❌, 💤).
import React from 'react';
import { Text, View } from 'react-native';
import Svg, { Circle, Ellipse, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { NL } from '../content';
import { MEME_TEMPLATES } from '../lib/memeLibrary';
import type { MemeOverlaySymbol, MemeTemplateId } from '../lib/upgradeTypes';
import { C, shadow } from '../theme';

function SceneGraphic({ id }: { id: MemeTemplateId }) {
  switch (id) {
    case 'meme_same':
      // Two identical shocked cats pointing at each other
      return (
        <Svg width={240} height={124} viewBox="0 0 240 124">
          <Rect x="4" y="4" width="232" height="116" rx="18" fill="#FFF7EB" />
          {/* Left Cat */}
          <Path d="M40 44 L48 22 L62 36 Z" fill="#F4A261" />
          <Path d="M84 44 L76 22 L62 36 Z" fill="#F4A261" />
          <Circle cx="62" cy="56" r="24" fill="#F4A261" />
          <Circle cx="54" cy="52" r="4.5" fill="#fff" />
          <Circle cx="70" cy="52" r="4.5" fill="#fff" />
          <Circle cx="55" cy="52" r="2.2" fill="#2A211F" />
          <Circle cx="71" cy="52" r="2.2" fill="#2A211F" />
          <Ellipse cx="62" cy="63" rx="5" ry="6" fill="#2A211F" />
          {/* Matching coral sweater */}
          <Rect x="42" y="79" width="40" height="32" rx="12" fill="#FF6B7B" />
          {/* Pointing paw */}
          <Path d="M82 88 L106 84" stroke="#F4A261" strokeWidth="8" strokeLinecap="round" />
          {/* Right Cat (identical mirror!) */}
          <Path d="M156 44 L164 22 L178 36 Z" fill="#F4A261" />
          <Path d="M200 44 L192 22 L178 36 Z" fill="#F4A261" />
          <Circle cx="178" cy="56" r="24" fill="#F4A261" />
          <Circle cx="170" cy="52" r="4.5" fill="#fff" />
          <Circle cx="186" cy="52" r="4.5" fill="#fff" />
          <Circle cx="169" cy="52" r="2.2" fill="#2A211F" />
          <Circle cx="185" cy="52" r="2.2" fill="#2A211F" />
          <Ellipse cx="178" cy="63" rx="5" ry="6" fill="#2A211F" />
          <Rect x="158" y="79" width="40" height="32" rx="12" fill="#FF6B7B" />
          <Path d="M158 88 L134 84" stroke="#F4A261" strokeWidth="8" strokeLinecap="round" />
          {/* Shock lines */}
          <SvgText x="120" y="34" fontSize="18" fontWeight="900" fill="#D97706" textAnchor="middle">?!</SvgText>
        </Svg>
      );
    case 'meme_diff':
      // Giant Golden Retriever vs tiny Chihuahua in the same hoodie
      return (
        <Svg width={240} height={124} viewBox="0 0 240 124">
          <Rect x="4" y="4" width="232" height="116" rx="18" fill="#EEF4FF" />
          {/* Giant Retriever */}
          <Ellipse cx="50" cy="48" rx="12" ry="20" fill="#D99B43" />
          <Ellipse cx="110" cy="48" rx="12" ry="20" fill="#D99B43" />
          <Circle cx="80" cy="48" r="30" fill="#F2BE68" />
          <Circle cx="69" cy="43" r="3.5" fill="#2A211F" />
          <Circle cx="91" cy="43" r="3.5" fill="#2A211F" />
          <Ellipse cx="80" cy="53" rx="6" ry="4" fill="#2A211F" />
          <Path d="M74 60 Q80 67 86 60" stroke="#2A211F" strokeWidth="2.5" fill="none" />
          <Rect x="46" y="74" width="68" height="42" rx="16" fill="#3B82F6" />
          {/* Tiny Chihuahua in same blue hoodie */}
          <Path d="M168 78 L161 62 L175 72 Z" fill="#E5C19B" />
          <Path d="M192 78 L199 62 L185 72 Z" fill="#E5C19B" />
          <Circle cx="180" cy="83" r="13" fill="#E5C19B" />
          <Circle cx="175" cy="81" r="2.8" fill="#2A211F" />
          <Circle cx="185" cy="81" r="2.8" fill="#2A211F" />
          <Circle cx="180" cy="86" r="2" fill="#2A211F" />
          <Rect x="169" y="95" width="22" height="21" rx="8" fill="#3B82F6" />
          {/* Size comparison arrows */}
          <Line x1="132" y1="26" x2="132" y2="112" stroke="#2563EB" strokeWidth="2" strokeDasharray="4,3" />
          <SvgText x="148" y="64" fontSize="14" fontWeight="800" fill="#2563EB">3XL vs XS</SvgText>
        </Svg>
      );
    case 'meme_bigger':
      // Cat eyeing a 3x bigger bowl next to a tiny puppy bowl
      return (
        <Svg width={240} height={124} viewBox="0 0 240 124">
          <Rect x="4" y="4" width="232" height="116" rx="18" fill="#FEF2F2" />
          {/* Scheming cat */}
          <Path d="M40 46 L46 26 L58 38 Z" fill="#6B7280" />
          <Path d="M76 46 L70 26 L58 38 Z" fill="#6B7280" />
          <Circle cx="58" cy="56" r="20" fill="#6B7280" />
          <Circle cx="51" cy="53" r="4" fill="#FEF08A" />
          <Circle cx="65" cy="53" r="4" fill="#FEF08A" />
          <Circle cx="53" cy="53" r="2" fill="#111" />
          <Circle cx="67" cy="53" r="2" fill="#111" />
          <Path d="M52 64 Q58 68 64 64" stroke="#fff" strokeWidth="2" fill="none" />
          {/* Small bowl */}
          <Path d="M36 96 L42 110 L74 110 L80 96 Z" fill="#94A3B8" />
          <Ellipse cx="58" cy="96" rx="22" ry="5" fill="#CBD5E1" />
          {/* Giant 3x bowl */}
          <Path d="M118 68 L130 112 L212 112 L224 68 Z" fill="#EF4444" />
          <Ellipse cx="171" cy="68" rx="53" ry="12" fill="#FCA5A5" />
          <Circle cx="152" cy="65" r="7" fill="#92400E" />
          <Circle cx="170" cy="62" r="8" fill="#B45309" />
          <Circle cx="188" cy="66" r="7" fill="#92400E" />
          <SvgText x="171" y="97" fontSize="14" fontWeight="900" fill="#fff" textAnchor="middle">3X JUMBO</SvgText>
        </Svg>
      );
    case 'meme_spicy':
      // Panda/Shiba breathing fire & crying after spicy food
      return (
        <Svg width={240} height={124} viewBox="0 0 240 124">
          <Rect x="4" y="4" width="232" height="116" rx="18" fill="#FFF1EC" />
          {/* Panda head blushing red */}
          <Circle cx="56" cy="30" r="11" fill="#2A211F" />
          <Circle cx="104" cy="30" r="11" fill="#2A211F" />
          <Circle cx="80" cy="58" r="30" fill="#FFD6D6" stroke="#F87171" strokeWidth="2.5" />
          <Ellipse cx="68" cy="50" rx="8" ry="6" fill="#2A211F" />
          <Ellipse cx="92" cy="50" rx="8" ry="6" fill="#2A211F" />
          <Circle cx="68" cy="50" r="2.5" fill="#fff" />
          <Circle cx="92" cy="50" r="2.5" fill="#fff" />
          {/* Tears */}
          <Path d="M62 58 Q56 70 60 80" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" fill="none" />
          <Path d="M98 58 Q104 70 100 80" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Open mouth breathing fire */}
          <Circle cx="86" cy="70" r="8" fill="#991B1B" />
          <Path d="M94 70 Q135 50 184 56 Q162 72 198 76 Q146 92 94 74 Z" fill="#F97316" />
          <Path d="M98 71 Q130 61 160 66 Q140 77 166 78 Q132 84 98 73 Z" fill="#FACC15" />
          {/* Spicy chili bowl */}
          <Path d="M180 96 L186 112 L218 112 L224 96 Z" fill="#DC2626" />
          <SvgText x="202" y="90" fontSize="18" textAnchor="middle">🌶️</SvgText>
        </Svg>
      );
    case 'meme_refuse':
      // Shiba Inu splooted flat on ground refusing to go home
      return (
        <Svg width={240} height={124} viewBox="0 0 240 124">
          <Rect x="4" y="4" width="232" height="116" rx="18" fill="#F5F3FF" />
          {/* Sidewalk */}
          <Rect x="12" y="94" width="216" height="20" rx="8" fill="#DDD6FE" />
          {/* Leash pulling left */}
          <Path d="M22 44 Q55 62 96 74" stroke="#7C3AED" strokeWidth="3.5" fill="none" />
          <SvgText x="32" y="36" fontSize="12" fontWeight="800" fill="#6D28D9">HOME →</SvgText>
          {/* Stubborn splooted Shiba */}
          <Ellipse cx="144" cy="84" rx="46" ry="20" fill="#E9A84C" />
          <Ellipse cx="148" cy="89" rx="34" ry="12" fill="#FFF7ED" />
          {/* Squished cheeks head */}
          <Path d="M88 64 L92 48 L104 60 Z" fill="#E9A84C" />
          <Path d="M118 64 L114 48 L102 60 Z" fill="#E9A84C" />
          <Circle cx="104" cy="74" r="20" fill="#E9A84C" />
          <Ellipse cx="104" cy="80" rx="14" ry="10" fill="#FFF7ED" />
          {/* Stubborn closed eyes */}
          <Path d="M94 71 L100 73 L94 75" stroke="#2A211F" strokeWidth="2.5" fill="none" />
          <Path d="M114 71 L108 73 L114 75" stroke="#2A211F" strokeWidth="2.5" fill="none" />
          <Circle cx="104" cy="79" r="3" fill="#2A211F" />
          <SvgText x="178" y="48" fontSize="14" fontWeight="900" fill="#7C3AED">NOPE!</SvgText>
        </Svg>
      );
    case 'meme_sleepy':
      // Cat face-planted onto laptop keyboard
      return (
        <Svg width={240} height={124} viewBox="0 0 240 124">
          <Rect x="4" y="4" width="232" height="116" rx="18" fill="#ECFDF5" />
          {/* Laptop screen + keyboard */}
          <Rect x="36" y="20" width="124" height="62" rx="8" fill="#334155" />
          <Rect x="42" y="26" width="112" height="50" rx="4" fill="#94A3B8" />
          <SvgText x="98" y="55" fontSize="11" fontWeight="700" fill="#0F172A" textAnchor="middle">asdfghjkl;;;</SvgText>
          <Path d="M24 82 L172 82 L188 108 L14 108 Z" fill="#64748B" />
          {/* Sleeping cat face-planted on keyboard */}
          <Ellipse cx="152" cy="92" rx="40" ry="18" fill="#F59E0B" />
          <Circle cx="110" cy="86" r="18" fill="#F59E0B" />
          <Path d="M98 73 L96 60 L108 70 Z" fill="#F59E0B" />
          <Path d="M120 73 L124 60 L112 70 Z" fill="#F59E0B" />
          <Path d="M100 88 Q105 92 110 88" stroke="#2A211F" strokeWidth="2.5" fill="none" />
          <SvgText x="182" y="42" fontSize="18" fontWeight="900" fill="#059669">Z</SvgText>
          <SvgText x="198" y="30" fontSize="14" fontWeight="900" fill="#059669">z</SvgText>
          <SvgText x="210" y="22" fontSize="11" fontWeight="900" fill="#059669">z</SvgText>
        </Svg>
      );
  }
}

export function MemeCard({
  templateId,
  overlaySymbol,
  nl,
}: {
  templateId: MemeTemplateId;
  overlaySymbol?: MemeOverlaySymbol;
  nl: NL;
}) {
  const tpl = MEME_TEMPLATES[templateId];
  const sym = overlaySymbol ?? tpl.overlaySymbol;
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
      <View style={{ position: 'relative', alignItems: 'center', justifyContent: 'center' }}>
        <SceneGraphic id={templateId} />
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
        {nl === 'ko' ? tpl.sceneKo : tpl.sceneEn}
      </Text>
    </View>
  );
}
