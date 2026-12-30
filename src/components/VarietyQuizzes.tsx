// Variety interactive mini-game quiz layouts used across ALL 5 languages (zh, ja, en, tr, id).
// Provides 6 visually & physically distinct mechanics so sessions never feel repetitive:
// 1. TrueFalseQuiz (O / X speed judgment)
// 2. AudioMatchQuiz (4-pair sound-only matching bubbles)
// 3. DialogueReplyQuiz (Live messenger chat quick-reply)
// 4. ClozeInlineQuiz (1-tap spotlight inline blank + 2x2 pastel grid)
// 5. SpotMistakeQuiz (Tap the wrong word tile, then pick the fix)
// 6. VocabPictureGridQuiz (Emoji/word card + 2x2 square tactile grid)
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { LANGS, type NL } from '../content';
import { LOOK_VOICE } from '../drama';
import { safeQuizHint, type QuizQuestion } from '../lib/quizEngine';
import { shuffle } from '../lib/shuffle';
import { useMatchPairs } from '../lib/useMatchPairs';
import type { LangCode } from '../lib/upgradeTypes';
import { playSfx } from '../sfx';
import { useStore } from '../store';
import { C, shadow } from '../theme';
import { zhPinyinFor } from '../readings';
import { Card, Mascot, SpeakerBtn, Tap, ZhAnnotatedText, say } from '../ui';
import { Person } from './Person';

/** Cute circular language mascot + bouncy speech-bubble prompt header with mood reaction. */
export function MascotPrompt({ lang, text, accent, mood }: { lang: LangCode; text: string; accent?: string; mood?: string }) {
  const L = LANGS[lang];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 10 }}>
      <View style={{ position: 'relative' }}>
        <View
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: L.tint,
            borderWidth: 2.5,
            borderColor: '#fff',
            alignItems: 'center',
            justifyContent: 'flex-end',
            overflow: 'hidden',
            ...shadow,
          }}
        >
          <Mascot k={L.img.peek} width={48} style={{ marginBottom: -3 }} />
        </View>
        {mood ? (
          <View
            style={{
              position: 'absolute',
              right: -4,
              bottom: -2,
              width: 22,
              height: 22,
              borderRadius: 11,
              backgroundColor: '#fff',
              borderWidth: 1.5,
              borderColor: '#F3DFD6',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 12 }}>{mood}</Text>
          </View>
        ) : null}
      </View>
      <View
        style={{
          flex: 1,
          backgroundColor: '#fff',
          borderRadius: 18,
          borderTopLeftRadius: 6,
          borderWidth: 2,
          borderColor: '#F3DFD6',
          borderBottomWidth: 3.5,
          borderBottomColor: '#E8CFC4',
          paddingHorizontal: 14,
          paddingVertical: 10,
        }}
      >
        <Text style={{ fontSize: 14.5, fontWeight: '800', color: accent ?? C.text, lineHeight: 20 }}>
          {text}
        </Text>
      </View>
    </View>
  );
}

/** 1. True / False (O / X) Speed Judgment */
export function TrueFalseQuiz({
  q,
  lang,
  tts,
  nl,
  showHint,
  locked,
  mood,
  onSubmit,
}: {
  q: QuizQuestion;
  lang: LangCode;
  tts: string;
  nl: NL;
  showHint: boolean;
  locked: boolean;
  mood?: string;
  onSubmit: (ok: boolean, answer: string) => void;
}) {
  const ko = nl === 'ko';
  const [choice, setChoice] = useState<boolean | null>(null);
  const isTrue = !!q.tfIsTrue;
  const shownMeaning = q.tfShownMeaning ?? (ko ? q.item.translationKo : q.item.translationEn);
  const realMeaning = ko ? q.item.translationKo : q.item.translationEn;
  const safeHint = safeQuizHint(q.item.hintText, lang, [shownMeaning, realMeaning], q.item.id.startsWith('word-'));
  const displayHint = lang === 'zh' ? zhPinyinFor('zh', q.item.targetText, safeHint) : (showHint ? safeHint : undefined);

  useEffect(() => {
    say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath);
  }, [q.signature, q.item.targetText, q.item.audioStoragePath, tts]);

  const pick = (val: boolean) => {
    if (locked) return;
    setChoice(val);
    onSubmit(val === isTrue, realMeaning);
  };

  const btnStyle = (val: boolean) => {
    const isCorrectBtn = val === isTrue;
    const pickedThis = choice === val;
    if (!locked) {
      return val
        ? { bg: '#F0FAF4', border: '#97D6B0', lip: '#58B37F', fg: '#256F48' }
        : { bg: '#FFF4F2', border: '#F2B9B2', lip: '#DC887E', fg: '#B5453E' };
    }
    if (isCorrectBtn) return { bg: '#D1FAE5', border: '#10B981', lip: '#059669', fg: '#065F46' };
    if (pickedThis) return { bg: '#FEE2E2', border: '#EF4444', lip: '#DC2626', fg: '#991B1B' };
    return { bg: '#F4EFEC', border: '#E4DAD5', lip: '#D6C8C1', fg: C.muted };
  };

  const oStyle = btnStyle(true);
  const xStyle = btnStyle(false);

  return (
    <View style={{ flex: 1 }}>
      <MascotPrompt
        lang={lang}
        mood={mood}
        text={ko ? 'O / X 스피드 퀴즈! 아래 뜻이 맞을까요?' : 'Quick O / X! Does this meaning match?'}
      />

      <Card style={{ padding: 22, alignItems: 'center', marginBottom: 16 }}>
        <View
          style={{
            backgroundColor: '#FFF3EC',
            borderRadius: 999,
            borderWidth: 1.5,
            borderColor: '#FAD3C6',
            paddingHorizontal: 12,
            paddingVertical: 4,
            marginBottom: 12,
          }}
        >
          <Text style={{ fontSize: 11.5, fontWeight: '900', color: C.coralText }}>
            ⚡ {ko ? '맞으면 O · 틀리면 X' : 'TRUE or FALSE'}
          </Text>
        </View>
        <Text style={{ fontSize: lang === 'zh' || lang === 'ja' ? 28 : 23, fontWeight: '800', color: C.text, textAlign: 'center' }}>
          {q.item.targetText}
        </Text>
        {displayHint ? (
          <Text style={{ fontSize: 13.5, fontWeight: '600', color: C.coralText, marginTop: 6, textAlign: 'center' }}>
            {displayHint}
          </Text>
        ) : null}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 14 }}>
          <SpeakerBtn onPress={() => say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath)} size={42} />
          <Pressable
            onPress={() => say(q.item.targetText, tts, 0.7, false, undefined, q.item.audioStoragePath)}
            style={{ backgroundColor: '#FFF8F4', borderWidth: 2, borderColor: '#F2CFC2', borderBottomWidth: 3.5, borderBottomColor: '#E7B4A2', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 7 }}
          >
            <Text style={{ fontSize: 13, fontWeight: '900', color: C.sub }}>🐢 0.7x</Text>
          </Pressable>
        </View>

        <View
          style={{
            width: '100%',
            backgroundColor: '#FFF8F4',
            borderWidth: 2,
            borderColor: '#F2D8CE',
            borderRadius: 18,
            paddingVertical: 14,
            paddingHorizontal: 16,
            marginTop: 18,
            alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: 11.5, fontWeight: '800', color: C.sub, marginBottom: 4 }}>
            {ko ? '이 뜻이 맞나요?' : 'Does this mean:'}
          </Text>
          <Text style={{ fontSize: 19, fontWeight: '800', color: C.text, textAlign: 'center' }}>
            “{shownMeaning}”
          </Text>
        </View>
      </Card>

      <View style={{ flex: 1, flexDirection: 'row', gap: 14, marginTop: 4 }}>
        <Tap onPress={locked ? undefined : () => pick(true)} style={{ flex: 1 }}>
          <View
            style={{
              flex: 1,
              minHeight: 140,
              borderRadius: 24,
              backgroundColor: oStyle.bg,
              borderWidth: 2.5,
              borderBottomWidth: 6,
              borderColor: oStyle.border,
              borderBottomColor: oStyle.lip,
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              opacity: locked && choice !== true && !isTrue ? 0.5 : 1,
            }}
          >
            <Text style={{ fontSize: 44, fontWeight: '900', color: oStyle.fg }}>O</Text>
            <Text style={{ fontSize: 17, fontWeight: '900', color: oStyle.fg }}>
              {ko ? '맞아요' : 'True'}
            </Text>
          </View>
        </Tap>

        <Tap onPress={locked ? undefined : () => pick(false)} style={{ flex: 1 }}>
          <View
            style={{
              flex: 1,
              minHeight: 140,
              borderRadius: 24,
              backgroundColor: xStyle.bg,
              borderWidth: 2.5,
              borderBottomWidth: 6,
              borderColor: xStyle.border,
              borderBottomColor: xStyle.lip,
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              opacity: locked && choice !== false && isTrue ? 0.5 : 1,
            }}
          >
            <Text style={{ fontSize: 44, fontWeight: '900', color: xStyle.fg }}>X</Text>
            <Text style={{ fontSize: 17, fontWeight: '900', color: xStyle.fg }}>
              {ko ? '틀려요' : 'False'}
            </Text>
          </View>
        </Tap>
      </View>
    </View>
  );
}

/** 2. Audio-Only 4-Pair Matching Bubbles */
export function AudioMatchQuiz({
  pairs,
  lang,
  tts,
  nl,
  locked,
  onComplete,
}: {
  pairs: NonNullable<QuizQuestion['matchPairs']>;
  lang: LangCode;
  tts: string;
  nl: NL;
  locked: boolean;
  onComplete: (ok: boolean, answer: string) => void;
}) {
  const ko = nl === 'ko';
  const { s } = useStore();
  const [rightOrder] = useState(() => shuffle(pairs.map((_, idx) => idx)));
  const { leftSel, rightSel, matched, shakeX, pickLeft, pickRight, isLeftBad, isRightBad } = useMatchPairs({
    total: pairs.length,
    locked,
    onCorrect: () => playSfx('correct', s.sound),
    onWrong: () => playSfx('wrong', s.sound),
    onAllMatched: (mistakes) => onComplete(mistakes <= 1, ko ? '소리 짝맞추기 완료!' : 'Audio match complete!'),
  });

  return (
    <View style={{ flex: 1 }}>
      <MascotPrompt
        lang={lang}
        text={ko ? '🎧 소리 짝맞추기 · 스피커를 눌러 소리와 뜻을 연결해요!' : '🎧 Audio Match · Tap a speaker bubble and match its meaning!'}
      />
      <View style={{ flex: 1, gap: 12 }}>
        {pairs.map((p, rowIdx) => {
          const rightIdx = rightOrder[rowIdx];
          const rp = pairs[rightIdx];
          const leftDone = matched.includes(rowIdx);
          const leftActive = leftSel === rowIdx;
          const leftBad = isLeftBad(rowIdx);
          const rightDone = matched.includes(rightIdx);
          const rightActive = rightSel === rightIdx;
          const rightBad = isRightBad(rightIdx);

          return (
            <View key={`am-${p.id}`} style={{ flex: 1, flexDirection: 'row', gap: 12 }}>
              {/* Left: tactile sound bubble (no text until matched!) */}
              <Animated.View style={{ flex: 1, transform: [{ translateX: leftBad ? shakeX : 0 }] }}>
                <Tap
                  style={{ flex: 1 }}
                  onPress={leftDone || locked ? undefined : () => { say(p.target, tts); pickLeft(rowIdx); }}
                >
                  <View
                    style={{
                      flex: 1,
                      minHeight: 108,
                      borderRadius: 22,
                      paddingHorizontal: 14,
                      flexDirection: 'row',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: 8,
                      backgroundColor: leftDone ? '#E8FAEF' : leftBad ? '#FFF0F0' : leftActive ? '#F1F5FA' : '#FFF4EE',
                      borderWidth: 2,
                      borderBottomWidth: 5,
                      borderColor: leftDone ? '#58C984' : leftBad ? '#F79D96' : leftActive ? '#9DB8D6' : '#FFC9B5',
                      borderBottomColor: leftDone ? '#35A663' : leftBad ? '#E56B62' : leftActive ? '#7899BE' : '#F5A58A',
                      opacity: leftDone ? 0.72 : 1,
                    }}
                  >
                    {leftDone ? (
                      <View style={{ alignItems: 'center' }}>
                        <Text selectable={false} numberOfLines={2} style={{ fontSize: lang === 'zh' || lang === 'ja' ? 20 : 16.5, fontWeight: '800', color: '#166534', textAlign: 'center' }}>
                          {p.target}
                        </Text>
                        {lang === 'zh' && zhPinyinFor('zh', p.target, p.hint) ? (
                          <Text selectable={false} numberOfLines={1} style={{ fontSize: 12, fontWeight: '600', color: '#15803D', marginTop: 2, textAlign: 'center' }}>
                            {zhPinyinFor('zh', p.target, p.hint)}
                          </Text>
                        ) : null}
                      </View>
                    ) : (
                      <Ionicons
                        name="volume-high"
                        size={32}
                        color={leftBad ? '#C2413B' : leftActive ? '#365578' : C.coralText}
                      />
                    )}
                  </View>
                </Tap>
              </Animated.View>

              {/* Right: meaning card */}
              <Animated.View style={{ flex: 1, transform: [{ translateX: rightBad ? shakeX : 0 }] }}>
                <Tap style={{ flex: 1 }} onPress={rightDone || locked ? undefined : () => pickRight(rightIdx)}>
                  <View
                    style={{
                      flex: 1,
                      minHeight: 108,
                      borderRadius: 22,
                      paddingHorizontal: 14,
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: rightDone ? '#E8FAEF' : rightBad ? '#FFF0F0' : rightActive ? '#F1F5FA' : '#FFFFFF',
                      borderWidth: 2,
                      borderBottomWidth: 5,
                      borderColor: rightDone ? '#58C984' : rightBad ? '#F79D96' : rightActive ? '#9DB8D6' : '#F2CFC2',
                      borderBottomColor: rightDone ? '#35A663' : rightBad ? '#E56B62' : rightActive ? '#7899BE' : '#E7B4A2',
                      opacity: rightDone ? 0.72 : 1,
                    }}
                  >
                    <Text selectable={false} numberOfLines={3} style={{ fontSize: 16.5, fontWeight: '700', color: C.text, textAlign: 'center' }}>
                      {ko ? rp.meaningKo : rp.meaningEn}
                    </Text>
                  </View>
                </Tap>
              </Animated.View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

/** 3. Messenger Chat Quick-Reply */
export function DialogueReplyQuiz({
  q,
  lang,
  tts,
  nl,
  showHint,
  locked,
  onSubmit,
}: {
  q: QuizQuestion;
  lang: LangCode;
  tts: string;
  nl: NL;
  showHint: boolean;
  locked: boolean;
  onSubmit: (ok: boolean, answer: string) => void;
}) {
  const ko = nl === 'ko';
  const turn = q.dialogueTurn!;
  const opts = q.options ?? [];
  const [pickedIdx, setPickedIdx] = useState<number | null>(null);
  const voice = LOOK_VOICE[turn.speakerLook];

  useEffect(() => {
    say(turn.promptText, tts, 0.85, voice);
  }, [q.signature, turn.promptText, tts, voice]);

  const safePromptHint = safeQuizHint(turn.promptHint, lang, [turn.promptMeaning, turn.promptText], false);
  const promptPy = lang === 'zh' ? zhPinyinFor('zh', turn.promptText, safePromptHint) : (showHint ? safePromptHint : undefined);
  const pickedOpt = pickedIdx !== null ? opts[pickedIdx] : null;

  return (
    <View style={{ flex: 1 }}>
      <MascotPrompt
        lang={lang}
        text={ko ? '💬 채팅 답장 고르기 · 상황에 맞는 자연스러운 말은?' : '💬 Quick Reply · Pick the most natural response!'}
      />

      {/* Messenger Frame */}
      <View
        style={{
          backgroundColor: '#FFF9F6',
          borderRadius: 24,
          borderWidth: 2,
          borderColor: '#F3DFD6',
          padding: 16,
          gap: 14,
          marginBottom: 16,
        }}
      >
        {/* Incoming bubble */}
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
          <Person look={turn.speakerLook} tl={lang} size={50} ring={C.coral} />
          <View style={{ flex: 1 }}>
            <ZhAnnotatedText
              text={turn.speakerName}
              showPinyin={lang === 'zh'}
              style={{ fontSize: 12, fontWeight: '800', color: C.sub, marginBottom: 4 }}
              pinyinStyle={{ fontSize: 10.5, color: C.coralText }}
            />
            <Tap onPress={() => say(turn.promptText, tts, 0.85, voice)}>
              <View
                style={{
                  backgroundColor: '#fff',
                  borderRadius: 18,
                  borderTopLeftRadius: 6,
                  borderWidth: 2,
                  borderBottomWidth: 3.5,
                  borderColor: '#F3DFD6',
                  borderBottomColor: '#E8CFC4',
                  padding: 13,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={{ flex: 1, fontSize: 18, fontWeight: '800', color: C.text }}>{turn.promptText}</Text>
                  <Ionicons name="volume-high" size={18} color={C.coralText} />
                </View>
                {promptPy ? (
                  <Text style={{ fontSize: 12.5, fontWeight: '600', color: C.coralText, marginTop: 3 }}>
                    {promptPy}
                  </Text>
                ) : null}
                <Text style={{ fontSize: 13, fontWeight: '600', color: C.sub, marginTop: 4 }}>
                  {turn.promptMeaning}
                </Text>
              </View>
            </Tap>
          </View>
        </View>

        {/* Outgoing bubble */}
        <View style={{ alignSelf: 'flex-end', maxWidth: '84%' }}>
          <View
            style={{
              backgroundColor: !pickedOpt
                ? '#FFF8F4'
                : locked && pickedOpt.correct
                  ? '#E8FAEF'
                  : locked
                    ? '#FFF0F0'
                    : '#F1F5FA',
              borderRadius: 18,
              borderTopRightRadius: 6,
              borderWidth: 2,
              borderStyle: pickedOpt ? 'solid' : 'dashed',
              borderColor: !pickedOpt
                ? '#E5BFB2'
                : locked && pickedOpt.correct
                  ? '#58C984'
                  : locked
                    ? '#F79D96'
                    : '#9DB8D6',
              paddingHorizontal: 15,
              paddingVertical: 11,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '800', color: !pickedOpt ? C.sub : C.text }}>
              {pickedOpt ? pickedOpt.text : (ko ? '답장 고르기...' : 'Choose a reply...')}
            </Text>
            {pickedOpt && lang === 'zh' && zhPinyinFor('zh', pickedOpt.text, pickedOpt.sub) ? (
              <Text style={{ fontSize: 12, fontWeight: '600', color: C.coralText, marginTop: 2 }}>
                {zhPinyinFor('zh', pickedOpt.text, pickedOpt.sub)}
              </Text>
            ) : null}
          </View>
        </View>
      </View>

      {/* 3 Quick-Reply Options */}
      <View style={{ flex: 1, gap: 10 }}>
        {opts.map((o, k) => {
          const isPicked = pickedIdx === k;
          const bg = !locked ? '#fff' : o.correct ? '#E8FAEF' : isPicked ? '#FFF0F0' : '#F6F1EE';
          const border = !locked ? '#F2CFC2' : o.correct ? '#58C984' : isPicked ? '#F79D96' : '#E5DCD7';
          const lip = !locked ? '#E7B4A2' : o.correct ? '#35A663' : isPicked ? '#E56B62' : '#D6C8C1';
          const safeSub = lang === 'zh'
            ? zhPinyinFor('zh', o.text, o.sub)
            : (showHint ? safeQuizHint(o.sub, lang, [turn.replyMeaning, o.text], false) : undefined);
          return (
            <Tap
              key={o.id}
              style={{ flex: 1 }}
              onPress={locked ? undefined : () => {
                setPickedIdx(k);
                say(o.text, tts);
                onSubmit(o.correct, turn.replyTarget);
              }}
            >
              <View
                style={{
                  flex: 1,
                  minHeight: 74,
                  backgroundColor: bg,
                  borderRadius: 18,
                  borderWidth: 2,
                  borderBottomWidth: 4.5,
                  borderColor: border,
                  borderBottomColor: lip,
                  paddingHorizontal: 15,
                  paddingVertical: 13,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 10,
                  opacity: locked && !o.correct && !isPicked ? 0.52 : 1,
                }}
              >
                <Text style={{ fontSize: 15, color: !locked ? C.coralText : o.correct ? '#16A34A' : '#DC2626', fontWeight: '900' }}>
                  ➤
                </Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 17, fontWeight: '800', color: C.text }}>{o.text}</Text>
                  {safeSub ? (
                    <Text style={{ fontSize: 12.5, fontWeight: '600', color: C.coralText, marginTop: 2 }}>{safeSub}</Text>
                  ) : null}
                </View>
              </View>
            </Tap>
          );
        })}
      </View>
    </View>
  );
}

/** 4. 1-Tap Inline Cloze Spotlight + 2x2 Pastel Grid */
export function ClozeInlineQuiz({
  q,
  lang,
  tts,
  nl,
  showHint,
  locked,
  mood,
  onSubmit,
}: {
  q: QuizQuestion;
  lang: LangCode;
  tts: string;
  nl: NL;
  showHint: boolean;
  locked: boolean;
  mood?: string;
  onSubmit: (ok: boolean, answer: string) => void;
}) {
  const ko = nl === 'ko';
  const segments = q.memeBlankSegments ?? [];
  const answer = q.blankAnswers?.[0] ?? '';
  const pool = q.blankPool ?? [];
  const [pickedWord, setPickedWord] = useState<string | null>(null);
  const meaning = ko ? q.item.translationKo : q.item.translationEn;
  const safeHint = safeQuizHint(q.item.hintText, lang, [meaning, answer], false);

  const pick = (word: string) => {
    if (locked) return;
    setPickedWord(word);
    say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath);
    onSubmit(word === answer, q.item.targetText);
  };

  return (
    <View style={{ flex: 1 }}>
      <MascotPrompt
        lang={lang}
        mood={mood}
        text={ko ? '문장 속 빈칸에 알맞은 블럭을 톡 넣어보세요!' : 'Tap the right block to fill the blank in the sentence!'}
      />

      <Card style={{ padding: 22, marginBottom: 18, alignItems: 'center' }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          {segments.map((seg, i) => {
            if (seg.kind === 'text') {
              const segPy = lang === 'zh' ? zhPinyinFor('zh', seg.text) : undefined;
              return (
                <View key={`ct-${i}`} style={{ alignItems: 'center' }}>
                  <Text style={{ fontSize: 22, fontWeight: '800', color: C.text }}>
                    {seg.text}
                  </Text>
                  {segPy ? (
                    <Text style={{ fontSize: 12, fontWeight: '600', color: C.coralText, marginTop: 1 }}>
                      {segPy}
                    </Text>
                  ) : null}
                </View>
              );
            }
            const filled = pickedWord !== null;
            const ok = filled && pickedWord === answer;
            const pickedPy = filled && lang === 'zh' ? zhPinyinFor('zh', pickedWord) : undefined;
            return (
              <View
                key={`cb-${i}`}
                style={{
                  minWidth: 74,
                  backgroundColor: !filled ? '#FFF7F3' : ok ? '#E8FAEF' : '#FFF0F0',
                  borderWidth: 2,
                  borderStyle: filled ? 'solid' : 'dashed',
                  borderColor: !filled ? '#E5A896' : ok ? '#58C984' : '#F79D96',
                  borderBottomWidth: filled ? 4 : 2,
                  borderBottomColor: !filled ? '#E5A896' : ok ? '#35A663' : '#E56B62',
                  borderRadius: 14,
                  paddingHorizontal: 14,
                  paddingVertical: 6,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 20, fontWeight: '900', color: !filled ? C.coralText : ok ? '#166534' : '#B91C1C' }}>
                  {pickedWord ?? ' ? '}
                </Text>
                {pickedPy ? (
                  <Text style={{ fontSize: 11.5, fontWeight: '600', color: ok ? '#15803D' : '#B91C1C', marginTop: 1 }}>
                    {pickedPy}
                  </Text>
                ) : null}
              </View>
            );
          })}
        </View>

        {lang !== 'zh' && showHint && safeHint ? (
          <Text style={{ fontSize: 13, fontWeight: '600', color: C.coralText, marginTop: 10, textAlign: 'center' }}>
            💡 {safeHint}
          </Text>
        ) : null}
        <Text style={{ fontSize: 16, fontWeight: '700', color: C.sub, marginTop: 10, textAlign: 'center' }}>
          “{meaning}”
        </Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 14 }}>
          <SpeakerBtn onPress={() => say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath)} size={38} />
          <Pressable
            onPress={() => say(q.item.targetText, tts, 0.7, false, undefined, q.item.audioStoragePath)}
            style={{ backgroundColor: '#FFF8F4', borderWidth: 2, borderColor: '#F2CFC2', borderBottomWidth: 3.5, borderBottomColor: '#E7B4A2', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6 }}
          >
            <Text style={{ fontSize: 12.5, fontWeight: '900', color: C.sub }}>🐢 0.7x</Text>
          </Pressable>
        </View>
      </Card>

      {/* 2x2 Pastel Grid */}
      <View style={{ flex: 1, gap: 12 }}>
        {Array.from({ length: Math.ceil(pool.length / 2) }, (_, r) => pool.slice(r * 2, r * 2 + 2)).map((row, rowIdx) => (
          <View key={`cloze-row-${rowIdx}`} style={{ flex: 1, flexDirection: 'row', gap: 12 }}>
            {row.map((word, colIdx) => {
              const idx = rowIdx * 2 + colIdx;
              const isPicked = pickedWord === word;
              const isCorrect = word === answer;
              const bg = !locked ? '#FFFFFF' : isCorrect ? '#E8FAEF' : isPicked ? '#FFF0F0' : '#F4EFEC';
              const border = !locked ? '#F2CFC2' : isCorrect ? '#58C984' : isPicked ? '#F79D96' : '#E5DCD7';
              const lip = !locked ? '#E7B4A2' : isCorrect ? '#35A663' : isPicked ? '#E56B62' : '#D6C8C1';
              return (
                <Tap key={`${word}-${idx}`} onPress={locked ? undefined : () => pick(word)} style={{ flex: 1 }}>
                  <View
                    style={{
                      flex: 1,
                      minHeight: 94,
                      borderRadius: 20,
                      backgroundColor: bg,
                      borderWidth: 2,
                      borderBottomWidth: 5,
                      borderColor: border,
                      borderBottomColor: lip,
                      justifyContent: 'center',
                      alignItems: 'center',
                      paddingHorizontal: 12,
                      paddingVertical: 12,
                      opacity: locked && !isCorrect && !isPicked ? 0.5 : 1,
                    }}
                  >
                    <Text style={{ fontSize: lang === 'zh' || lang === 'ja' ? 22 : 18, fontWeight: '800', color: C.text, textAlign: 'center' }}>
                      {word}
                    </Text>
                    {lang === 'zh' && zhPinyinFor('zh', word) ? (
                      <Text style={{ fontSize: 13, fontWeight: '600', color: C.coralText, marginTop: 3, textAlign: 'center' }}>
                        {zhPinyinFor('zh', word)}
                      </Text>
                    ) : null}
                  </View>
                </Tap>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

/** 5. Spot the Mistake + Word Fix */
export function SpotMistakeQuiz({
  q,
  lang,
  tts,
  nl,
  locked,
  onSubmit,
}: {
  q: QuizQuestion;
  lang: LangCode;
  tts: string;
  nl: NL;
  locked: boolean;
  onSubmit: (ok: boolean, answer: string) => void;
}) {
  const ko = nl === 'ko';
  const data = q.spotData!;
  const [foundBug, setFoundBug] = useState(false);
  const [wrongMsg, setWrongMsg] = useState<string | null>(null);
  const [pickedFix, setPickedFix] = useState<string | null>(null);
  const [shakeX] = useState(() => new Animated.Value(0));
  const [shakenIdx, setShakenIdx] = useState<number | null>(null);

  const tapTile = (idx: number) => {
    if (locked || foundBug) return;
    if (idx === data.bugIndex) {
      setWrongMsg(null);
      setFoundBug(true);
      return;
    }
    setShakenIdx(idx);
    setWrongMsg(ko ? '이 단어는 맞아요! 다른 단어를 찾아보세요' : 'That word is right! Try another word.');
    shakeX.setValue(0);
    Animated.sequence([
      Animated.timing(shakeX, { toValue: -7, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: 7, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: -5, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: 0, duration: 55, useNativeDriver: true }),
    ]).start();
  };

  const pickFix = (choice: string) => {
    if (locked) return;
    setPickedFix(choice);
    say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath);
    onSubmit(choice === data.correctWord, q.item.targetText);
  };

  return (
    <View style={{ flex: 1 }}>
      <MascotPrompt
        lang={lang}
        text={
          foundBug
            ? ko ? '🔧 찾았어요! 올바른 단어로 고쳐볼까요?' : '🔧 Found it! Pick the right word!'
            : ko ? '🕵️ 틀린 단어 찾기 · 뜻과 안 맞는 단어를 톡 눌러요!' : '🕵️ Spot the mistake · Tap the word that doesn’t belong!'
        }
      />

      <Card style={{ padding: 20, marginBottom: 16, alignItems: 'center' }}>
        <Text style={{ fontSize: 12, fontWeight: '900', color: C.coralText, marginBottom: 6 }}>
          {ko ? '원래 뜻' : 'Intended meaning'}
        </Text>
        <Text style={{ fontSize: 19, fontWeight: '800', color: C.text, textAlign: 'center' }}>
          “{ko ? q.item.translationKo : q.item.translationEn}”
        </Text>
      </Card>

      {/* Tappable sentence blocks */}
      <View
        style={{
          backgroundColor: '#fff',
          borderRadius: 22,
          borderWidth: 2,
          borderColor: '#F3DFD6',
          borderBottomWidth: 4,
          borderBottomColor: '#E8CFC4',
          padding: 18,
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 10,
          marginBottom: 12,
        }}
      >
        {data.blocks.map((word, idx) => {
          const isBug = idx === data.bugIndex;
          const fixedShow = foundBug && isBug;
          const displayWord = pickedFix !== null && isBug ? pickedFix : word;
          const bg = fixedShow
            ? pickedFix === null
              ? '#F1F5FA'
              : pickedFix === data.correctWord
                ? '#E8FAEF'
                : '#FFF0F0'
            : '#FFF9F6';
          const border = fixedShow
            ? pickedFix === null
              ? '#9DB8D6'
              : pickedFix === data.correctWord
                ? '#58C984'
                : '#F79D96'
            : '#FFC9B5';
          const lip = fixedShow
            ? pickedFix === null
              ? '#7899BE'
              : pickedFix === data.correctWord
                ? '#35A663'
                : '#E56B62'
            : '#F5A58A';

          return (
            <Animated.View key={`sm-${idx}`} style={{ transform: [{ translateX: shakenIdx === idx ? shakeX : 0 }] }}>
              <Tap onPress={locked || foundBug ? undefined : () => tapTile(idx)}>
                <View
                  style={{
                    backgroundColor: bg,
                    borderWidth: 2,
                    borderBottomWidth: 4.5,
                    borderColor: border,
                    borderBottomColor: lip,
                    borderRadius: 16,
                    paddingHorizontal: 15,
                    paddingVertical: 10,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  {fixedShow && pickedFix === null ? <Text style={{ fontSize: 13 }}>🔧</Text> : null}
                  <View style={{ alignItems: 'center' }}>
                    <Text style={{ fontSize: lang === 'zh' || lang === 'ja' ? 21 : 17.5, fontWeight: '800', color: fixedShow && pickedFix === null ? '#365578' : C.text }}>
                      {displayWord}
                    </Text>
                    {lang === 'zh' && zhPinyinFor('zh', displayWord) ? (
                      <Text style={{ fontSize: 12, fontWeight: '600', color: fixedShow && pickedFix === null ? '#365578' : C.coralText, marginTop: 2 }}>
                        {zhPinyinFor('zh', displayWord)}
                      </Text>
                    ) : null}
                  </View>
                </View>
              </Tap>
            </Animated.View>
          );
        })}
      </View>

      {wrongMsg && !foundBug ? (
        <Text style={{ fontSize: 13.5, fontWeight: '800', color: '#D97706', textAlign: 'center', marginTop: 4 }}>
          {wrongMsg}
        </Text>
      ) : null}

      {foundBug ? (
        <View style={{ marginTop: 14 }}>
          <Text style={{ fontSize: 13.5, fontWeight: '800', color: C.coralText, textAlign: 'center', marginBottom: 10 }}>
            {ko ? '대신 들어갈 올바른 단어를 고르세요' : 'Choose the correct replacement'}
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
            {data.choices.map((ch, idx) => {
              const isPicked = pickedFix === ch;
              const isCorrect = ch === data.correctWord;
              const bg = !locked ? '#fff' : isCorrect ? '#E8FAEF' : isPicked ? '#FFF0F0' : '#F4EFEC';
              const border = !locked ? '#F2CFC2' : isCorrect ? '#58C984' : isPicked ? '#F79D96' : '#E5DCD7';
              const lip = !locked ? '#E7B4A2' : isCorrect ? '#35A663' : isPicked ? '#E56B62' : '#D6C8C1';
              return (
                <Tap key={`fix-${ch}-${idx}`} onPress={locked ? undefined : () => pickFix(ch)}>
                  <View
                    style={{
                      minWidth: 92,
                      backgroundColor: bg,
                      borderWidth: 2,
                      borderBottomWidth: 5,
                      borderColor: border,
                      borderBottomColor: lip,
                      borderRadius: 18,
                      paddingHorizontal: 18,
                      paddingVertical: 13,
                      alignItems: 'center',
                      opacity: locked && !isCorrect && !isPicked ? 0.5 : 1,
                    }}
                  >
                    <Text style={{ fontSize: lang === 'zh' || lang === 'ja' ? 20 : 17, fontWeight: '800', color: C.text }}>
                      {ch}
                    </Text>
                    {lang === 'zh' && zhPinyinFor('zh', ch) ? (
                      <Text style={{ fontSize: 12, fontWeight: '600', color: C.coralText, marginTop: 2 }}>
                        {zhPinyinFor('zh', ch)}
                      </Text>
                    ) : null}
                  </View>
                </Tap>
              );
            })}
          </View>
        </View>
      ) : null}
    </View>
  );
}

/** 6. Upgraded Visual 2x2 Vocab Picture Grid */
export function VocabPictureGridQuiz({
  q,
  lang,
  tts,
  nl,
  showHint,
  locked,
  picked,
  mood,
  onPick,
}: {
  q: QuizQuestion;
  lang: LangCode;
  tts: string;
  nl: NL;
  showHint: boolean;
  locked: boolean;
  picked: number | null;
  mood?: string;
  onPick: (idx: number, ok: boolean, answer: string) => void;
}) {
  const ko = nl === 'ko';
  const opts = q.options ?? [];
  const realMeaning = ko ? q.item.translationKo : q.item.translationEn;
  const safeVocabHint = safeQuizHint(
    q.item.hintText,
    lang,
    [realMeaning, ...opts.map((o) => o.text)],
    true,
  );
  const displayVocabHint = lang === 'zh' ? zhPinyinFor('zh', q.item.targetText, safeVocabHint) : (showHint ? safeVocabHint : undefined);

  return (
    <View style={{ flex: 1 }}>
      <MascotPrompt
        lang={lang}
        mood={mood}
        text={ko ? '그림과 소리를 듣고 알맞은 카드를 톡!' : 'Listen and tap the matching card!'}
      />

      <Card style={{ padding: 22, marginBottom: 18, alignItems: 'center' }}>
        {q.item.pictureEmoji ? <Text style={{ fontSize: 54, marginBottom: 6 }}>{q.item.pictureEmoji}</Text> : null}
        <Text style={{ fontSize: 28, fontWeight: '800', color: C.text, textAlign: 'center' }}>{q.item.targetText}</Text>
        {displayVocabHint ? (
          <Text style={{ fontSize: 14, color: C.coralText, marginTop: 4 }}>{displayVocabHint}</Text>
        ) : null}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 14 }}>
          <SpeakerBtn onPress={() => say(q.item.targetText, tts, 0.85, false, undefined, q.item.audioStoragePath)} size={42} />
          <Pressable
            onPress={() => say(q.item.targetText, tts, 0.7, false, undefined, q.item.audioStoragePath)}
            style={{ backgroundColor: '#EFFBF4', borderWidth: 2, borderColor: '#BDE8CE', borderBottomWidth: 3.5, borderBottomColor: '#86D1A5', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 7 }}
          >
            <Text style={{ fontSize: 13, fontWeight: '900', color: '#1E8E57' }}>🐢 0.7x</Text>
          </Pressable>
        </View>
      </Card>

      {/* 2x2 Tactile Square Card Grid */}
      <View style={{ flex: 1, gap: 12 }}>
        {Array.from({ length: Math.ceil(opts.length / 2) }, (_, r) => opts.slice(r * 2, r * 2 + 2)).map((row, rowIdx) => (
          <View key={`vp-row-${rowIdx}`} style={{ flex: 1, flexDirection: 'row', gap: 12 }}>
            {row.map((o, colIdx) => {
              const k = rowIdx * 2 + colIdx;
              const isPicked = picked === k;
              const bg = !locked ? '#FFFFFF' : o.correct ? '#E8FAEF' : isPicked ? '#FFF0F0' : '#F4EFEC';
              const border = !locked ? '#F2CFC2' : o.correct ? '#58C984' : isPicked ? '#F79D96' : '#E5DCD7';
              const lip = !locked ? '#E7B4A2' : o.correct ? '#35A663' : isPicked ? '#E56B62' : '#D6C8C1';
              const label = o.emoji && !q.item.pictureEmoji ? `${o.emoji} ${o.text}` : o.text;
              return (
                <Tap
                  key={o.id}
                  onPress={locked ? undefined : () => onPick(k, o.correct, realMeaning)}
                  style={{ flex: 1 }}
                >
                  <View
                    style={{
                      flex: 1,
                      minHeight: 104,
                      borderRadius: 22,
                      backgroundColor: bg,
                      borderWidth: 2,
                      borderBottomWidth: 5,
                      borderColor: border,
                      borderBottomColor: lip,
                      justifyContent: 'center',
                      alignItems: 'center',
                      paddingHorizontal: 12,
                      paddingVertical: 14,
                      opacity: locked && !o.correct && !isPicked ? 0.5 : 1,
                    }}
                  >
                    <Text style={{ fontSize: 17.5, fontWeight: '800', color: C.text, textAlign: 'center', lineHeight: 23 }}>
                      {label}
                    </Text>
                  </View>
                </Tap>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}
