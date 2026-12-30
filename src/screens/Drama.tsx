// C-Drama (Chinese) and J-Drama (Japanese) tab: the scene list, and one scene = dialogue → expressions → 15-question quiz.
import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useScreenSize } from '../components/DeviceFrame';
import { Person } from '../components/Person';
import { LANGS, TL } from '../content';
import { tokSpeech, wordSpeech, type Quiz, type Tok } from '../daily';
import { DRAMA, DRAMA_MAX_WRONG, DRAMA_SIZE, DramaLine, DramaScene, DramaTL, LOOK_VOICE, NAME_READING, dramaGroupTitle, dramaOpen, dramaQuiz, dramaTlOf } from '../drama';
import { IMG } from '../images';
import { useNav } from '../nav';
import { pinyinOf } from '../readings';
import { playSfx } from '../sfx';
import { canAccessDramaScenario } from '../lib/accessControl';
import { shuffleOptions } from '../lib/shuffle';
import { todayIdx, useStore, useSubscription } from '../store';
import { C, shadow } from '../theme';
import { CTA, Card, FullMascot, Mascot, Option, Progress, RoundIcon, Screen, SpeakerBtn, Tap, ZhAnnotatedText, say, st, stopAllSpeech } from '../ui';
import { Feedback, Han, QuizView } from './Daily';
import { TabBar } from './Main';

const TTS = (sc: DramaScene) => DRAMA[dramaTlOf(sc.id)].tts;
const titleReading = (sc: DramaScene) => sc.reading ?? (dramaTlOf(sc.id) === 'id' || dramaTlOf(sc.id) === 'tr' || dramaTlOf(sc.id) === 'en' ? '' : pinyinOf(sc.title));
/** The drama of the language being learned. */
const dramaTl = (tl: TL | null): DramaTL => (tl === 'ja' ? 'ja' : tl === 'id' ? 'id' : tl === 'tr' ? 'tr' : tl === 'en' ? 'en' : 'zh');
const PASS_XP = 30;

/** The scenes come in sets of ten, so the tab fits cleanly on screen. */
const GROUP = 10;

function SceneRow({ i }: { i: number }) {
  const { sub, isAdmin, plan, bypassAdmin } = useSubscription();
  const { s } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const tl = dramaTl(s.tl), sc = DRAMA[tl].scenes[i];
  const inSit = i % GROUP;
  const planOk = canAccessDramaScenario(sub, i, inSit, isAdmin);
  const seqOpen = inSit === 0 || dramaOpen(tl, i, s.drama, bypassAdmin);
  const passed = s.drama.includes(sc.id), open = planOk && seqOpen;
  const onPress = !planOk
    ? () => nav.push({ name: 'pricing', reason: 'drama', recommended: plan === 'free' ? 'pro' : 'plus' })
    : open
      ? () => nav.push({ name: 'drama', id: sc.id })
      : undefined;
  return (
    <Tap onPress={onPress} style={{ marginBottom: 12 }}>
      <View style={[st.card, { padding: 16, flexDirection: 'row', alignItems: 'center', opacity: open ? 1 : 0.65 }]}>
        <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: passed ? C.green : !planOk ? '#FFE8EB' : C.coralSoft, alignItems: 'center', justifyContent: 'center', marginRight: 14 }}>
          <Ionicons name={passed ? 'checkmark' : !planOk ? 'lock-closed' : open ? 'film' : 'lock-closed'} size={22} color={passed ? '#fff' : !planOk ? '#E24A63' : C.coral} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 12.5, fontWeight: '700', color: C.coralText }}>{sc.sub[nl]}</Text>
          <Text style={{ fontSize: 19, fontWeight: '800', color: C.text, marginTop: 2 }}>{sc.title}</Text>
          <Text style={{ fontSize: 13, color: C.sub, marginTop: 1 }}>{titleReading(sc)}</Text>
        </View>
        {!planOk ? (
          <View style={{ backgroundColor: '#FF6B7B', borderRadius: 999, paddingHorizontal: 9, paddingVertical: 4 }}>
            <Text style={{ fontSize: 10.5, fontWeight: '800', color: '#fff' }}>{plan === 'free' ? 'PRO' : 'PLUS'}</Text>
          </View>
        ) : open ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            {plan === 'free' && inSit === 0 && !passed ? (
              <View style={{ backgroundColor: C.greenBg, borderWidth: 1, borderColor: C.greenLine, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 }}>
                <Text style={{ fontSize: 10, fontWeight: '800', color: C.green }}>FREE</Text>
              </View>
            ) : null}
            <Ionicons name="chevron-forward" size={20} color={C.muted} />
          </View>
        ) : null}
      </View>
    </Tap>
  );
}

export function DramaScreen() {
  const { sub, isAdmin, plan } = useSubscription();
  const { s } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  const tl = dramaTl(s.tl), L = LANGS[tl], { name, scenes } = DRAMA[tl];
  const { width } = useScreenSize();
  // Responsive grid matching grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
  const cols = width >= 960 ? 3 : width >= 340 ? 2 : 1;
  const GROUPS = Math.ceil(scenes.length / GROUP), passedN = scenes.filter((x) => s.drama.includes(x.id)).length;
  const next = scenes.findIndex((x) => !s.drama.includes(x.id));
  const nextPlanOk = next >= 0 ? canAccessDramaScenario(sub, next, next % GROUP, isAdmin) : true;
  const groupIndices = Array.from({ length: GROUPS }, (_, g) => g);
  const rows: number[][] = [];
  for (let i = 0; i < groupIndices.length; i += cols) rows.push(groupIndices.slice(i, i + cols));

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 18, paddingTop: 14, paddingBottom: 20 }}>
        <Text style={[st.h1, { textAlign: 'left' }]}>{name}</Text>
        <Text style={[st.h1sub, { textAlign: 'left' }]}>{ko ? `드라마 속 현지인 대화 · ${passedN}/${scenes.length} 통과` : `How locals talk in dramas · ${passedN}/${scenes.length} passed`}</Text>
        {next >= 0 ? (
          <>
            <View style={{ alignItems: 'center', marginTop: 10, marginBottom: -9, zIndex: 3 }}>
              <Mascot k={L.img.peek} width={96 * IMG[L.img.peek].ar} />
            </View>
            <Tap onPress={() => (nextPlanOk ? nav.push({ name: 'drama', id: scenes[next].id }) : nav.push({ name: 'pricing', reason: 'drama', recommended: plan === 'free' ? 'pro' : 'plus' }))} style={{ marginBottom: 14 }}>
              <View style={[st.card, { paddingVertical: 12, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', backgroundColor: C.coral }]}>
                <Ionicons name={nextPlanOk ? 'play-circle' : 'lock-open'} size={34} color="#fff" style={{ marginRight: 12 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12.5, fontWeight: '700', color: '#fff' }}>
                    {nextPlanOk
                      ? (ko ? `이어서 하기 · ${scenes[next].sub.ko}` : `Continue · ${scenes[next].sub.en}`)
                      : (ko ? `👑 ${plan === 'free' ? 'Pro' : 'Plus'} 업그레이드 · 다음 시나리오 열기` : `👑 Upgrade to ${plan === 'free' ? 'Pro' : 'Plus'} · Unlock next scene`)}
                  </Text>
                  <Text numberOfLines={1} style={{ fontSize: 17, fontWeight: '800', color: '#fff', marginTop: 1 }}>{scenes[next].title}</Text>
                  <Text numberOfLines={1} style={{ fontSize: 12.5, color: '#fff' }}>{titleReading(scenes[next])}</Text>
                </View>
              </View>
            </Tap>
          </>
        ) : null}
        {/* a single set needs no tiles: show its scenes */}
        {GROUPS === 1 ? scenes.map((sc, i) => <SceneRow key={sc.id} i={i} />) : (
          <View>
            {rows.map((row, rowIdx) => (
              <View key={rowIdx} style={{ flexDirection: 'row', gap: 14, marginBottom: 14, alignItems: 'stretch' }}>
                {row.map((g) => {
                  const ids = scenes.slice(g * GROUP, (g + 1) * GROUP).map((x) => x.id);
                  const done = ids.filter((x) => s.drama.includes(x)).length;
                  const groupPlanOk = canAccessDramaScenario(sub, g * GROUP, 0, isAdmin);
                  const open = groupPlanOk;
                  const full = done === ids.length;
                  const now = next >= g * GROUP && next < (g + 1) * GROUP;
                  return (
                    <Tap
                      key={g}
                      onPress={!groupPlanOk ? () => nav.push({ name: 'pricing', reason: 'drama', recommended: plan === 'free' ? 'pro' : 'plus' }) : open ? () => nav.push({ name: 'dramaGroup', group: g }) : undefined}
                      style={{ flex: 1 }}
                    >
                      <View
                        style={[
                          st.card,
                          {
                            flex: 1,
                            height: 156,
                            minHeight: 156,
                            padding: 18,
                            borderRadius: 24,
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            borderWidth: 2,
                            borderColor: now ? C.coral : '#F7DFE2',
                            opacity: open ? 1 : 0.65,
                          },
                        ]}
                      >
                        {/* Top icon badge */}
                        <View
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 17,
                            backgroundColor: full ? C.greenBg : !groupPlanOk ? '#FFE8EB' : C.coralSoft,
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Ionicons
                            name={full ? 'checkmark-circle' : !groupPlanOk ? 'lock-closed' : open ? 'film' : 'lock-closed'}
                            size={18}
                            color={full ? C.green : !groupPlanOk ? '#E24A63' : C.coral}
                          />
                        </View>

                        {/* Fixed-height title area (unifies 1-line & 2-line titles) */}
                        <View style={{ minHeight: 48, width: '100%', alignItems: 'center', justifyContent: 'center' }}>
                          <Text
                            numberOfLines={2}
                            ellipsizeMode="tail"
                            style={{ fontSize: 15, lineHeight: 21, fontWeight: '800', color: C.text, textAlign: 'center' }}
                          >
                            {dramaGroupTitle(tl, g, nl)}
                          </Text>
                        </View>

                        {/* Bottom progress bar pinned strictly to the same baseline */}
                        <View style={{ marginTop: 'auto', paddingTop: 10, width: '100%', alignItems: 'center' }}>
                          <Text
                            style={{
                              fontSize: 12.5,
                              color: !groupPlanOk ? '#E24A63' : C.sub,
                              fontWeight: !groupPlanOk ? '700' : '600',
                            }}
                          >
                            {!groupPlanOk
                              ? (ko ? `👑 ${plan === 'free' ? 'PRO' : 'PLUS'} 전용` : `👑 ${plan === 'free' ? 'PRO' : 'PLUS'}`)
                              : (ko ? `${done}/${ids.length} 통과` : `${done}/${ids.length} passed`)}
                          </Text>
                          <View style={{ width: '100%', height: 7, borderRadius: 4, backgroundColor: '#FFE4E8', marginTop: 6, overflow: 'hidden' }}>
                            <View style={{ width: `${(done / ids.length) * 100}%`, height: '100%', backgroundColor: full ? C.green : C.coral, borderRadius: 4 }} />
                          </View>
                        </View>
                      </View>
                    </Tap>
                  );
                })}
                {Array.from({ length: Math.max(0, cols - row.length) }, (_, p) => (
                  <View key={`pad-${p}`} style={{ flex: 1 }} />
                ))}
              </View>
            ))}
          </View>
        )}
      </ScrollView>
      <TabBar tab="drama" />
    </Screen>
  );
}

/** The ten scenes of one set. */
export function DramaGroupScreen({ group }: { group: number }) {
  const { s } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const tl = dramaTl(s.tl), { scenes } = DRAMA[tl];
  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 6 }}>
        <RoundIcon name="chevron-back" size={34} onPress={nav.back} />
        <Text numberOfLines={1} style={{ fontSize: 19, fontWeight: '800', color: C.text, marginLeft: 12, flex: 1 }}>{dramaGroupTitle(tl, group, nl)}</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 10, paddingBottom: 30 }}>
        {scenes.slice(group * GROUP, (group + 1) * GROUP).map((sc, k) => <SceneRow key={sc.id} i={group * GROUP + k} />)}
      </ScrollView>
      <TabBar tab="drama" />
    </Screen>
  );
}

export function DramaSceneScreen({ id }: { id: string }) {
  const { s } = useStore();
  const nav = useNav();
  const ko = s.nl === 'ko';
  const sc = DRAMA[dramaTlOf(id)].scenes.find((x) => x.id === id)!;
  const [stage, setStage] = useState<'talk' | 'words' | 'quiz'>('talk');
  const go = (x: typeof stage) => { stopAllSpeech(); setStage(x); };
  if (stage === 'quiz') return <DramaQuiz sc={sc} onReview={() => go('talk')} />;
  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 10 }}>
        <RoundIcon name={stage === 'talk' ? 'close' : 'chevron-back'} size={34} onPress={stage === 'talk' ? nav.back : () => go('talk')} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={{ fontSize: 12.5, fontWeight: '700', color: C.coralText }}>{stage === 'talk' ? (ko ? '1 · 대화' : '1 · Dialogue') : ko ? '2 · 핵심 표현' : '2 · Key expressions'}</Text>
          <Text style={{ fontSize: 19, fontWeight: '800', color: C.text }}>{sc.title}</Text>
          <Text style={{ fontSize: 12.5, color: C.sub }}>{titleReading(sc)}</Text>
        </View>
      </View>
      {stage === 'talk' ? <Talk key={sc.id} sc={sc} onNext={() => go('words')} /> : <Words sc={sc} onNext={() => go('quiz')} />}
    </Screen>
  );
}

/** Joins punctuation to the word before it, so a "。" or "." never lands alone on a new row. */
const joined = (tokens: Tok[]) => tokens.reduce<Tok[]>((a, t) => (!t.p && /^[\p{P}]+$/u.test(t.t) && a.length ? [...a.slice(0, -1), { ...a[a.length - 1], t: a[a.length - 1].t + t.t }] : [...a, t]), []);

/** Opened by the 뜻풀이 button: what the line really says, its words (tap to hear), and its grammar. */
function LineHelp({ sc, line }: { sc: DramaScene; line: DramaLine }) {
  const { s } = useStore();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  const showPy = dramaTlOf(sc.id) === 'zh' && s.showHintsDefault !== false;
  const { note, words } = line, grammar = line.grammar.map((k) => DRAMA[dramaTlOf(sc.id)].grammar[k]);
  const head = { fontSize: 12.5, fontWeight: '800', color: C.coralText, marginTop: 14, marginBottom: 6 } as const;
  return (
    <View style={{ marginTop: 10, borderTopWidth: 1, borderTopColor: C.line }}>
      <Text style={[head, { marginTop: 10 }]}>{ko ? '설명' : 'What it means'}</Text>
      <ZhAnnotatedText text={note[nl]} showPinyin={showPy} style={{ fontSize: 14, color: C.text, lineHeight: 21 }} pinyinStyle={{ fontSize: 12.5 }} />
      {words.length ? <Text style={head}>{ko ? '단어' : 'Words'}</Text> : null}
      {words.map((w) => (
        <Pressable key={w.t} onPress={() => say(wordSpeech(dramaTlOf(sc.id), w.t, w.r), TTS(sc), 0.85, LOOK_VOICE[sc.cast[line.who].look])} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 5 }}>
          <Ionicons name="volume-medium" size={16} color={C.coral} style={{ marginRight: 7 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: '800', color: C.text }}>{w.t} <Text style={{ fontSize: 12.5, fontWeight: '400', color: C.sub }}>{w.r}</Text></Text>
            <Text style={{ fontSize: 13.5, color: C.text }}>{w.m[nl]}</Text>
          </View>
          {w.key ? <Text style={{ fontSize: 11, fontWeight: '800', color: '#fff', backgroundColor: C.coral, borderRadius: 8, overflow: 'hidden', paddingHorizontal: 7, paddingVertical: 2 }}>{ko ? '핵심' : 'Key'}</Text> : null}
        </Pressable>
      ))}
      <Text style={head}>{ko ? '문법' : 'Grammar'}</Text>
      {grammar.map((g) => (
        <View key={g.title.en} style={{ marginBottom: 8 }}>
          <ZhAnnotatedText text={g.title[nl]} showPinyin={showPy} style={{ fontSize: 14.5, fontWeight: '800', color: C.text }} pinyinStyle={{ fontSize: 13 }} />
          <ZhAnnotatedText text={g.text[nl]} showPinyin={showPy} style={{ fontSize: 13.5, color: C.sub, lineHeight: 20, marginTop: 1 }} pinyinStyle={{ fontSize: 12 }} />
        </View>
      ))}
    </View>
  );
}

/** The dialogue as a chat: auto-plays line by line with TTS audio, with pause/resume, manual step, and replay controls. */
function Talk({ sc, onNext }: { sc: DramaScene; onNext: () => void }) {
  const { s } = useStore();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  const [n, setN] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [meaning, setMeaning] = useState(true);
  const [open, setOpen] = useState<number[]>([]); // lines whose explanation is open
  const follow = useRef(false); // go down for a new line, but stay put when an explanation above opens
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const runIdRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const end = n >= sc.lines.length;

  const clearTimers = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (safetyRef.current !== null) {
      clearTimeout(safetyRef.current);
      safetyRef.current = null;
    }
  }, []);

  const stopAuto = useCallback(() => {
    runIdRef.current += 1;
    clearTimers();
    setAutoPlay(false);
    setSpeakingIdx(null);
    stopAllSpeech();
  }, [clearTimers]);

  const runAutoFrom = useCallback((startIdx: number, id: number) => {
    const step = (idx: number) => {
      if (id !== runIdRef.current) return;
      if (idx >= sc.lines.length) {
        setSpeakingIdx(null);
        setAutoPlay(false);
        return;
      }
      follow.current = true;
      setN((prev) => Math.max(prev, idx + 1));
      setSpeakingIdx(idx);

      const line = sc.lines[idx];
      const speechText = tokSpeech(dramaTlOf(sc.id), line.tokens);
      const voice = LOOK_VOICE[sc.cast[line.who].look];

      let done = false;
      const advanceOnce = () => {
        if (done || id !== runIdRef.current) return;
        done = true;
        if (safetyRef.current !== null) {
          clearTimeout(safetyRef.current);
          safetyRef.current = null;
        }
        setSpeakingIdx((cur) => (cur === idx ? null : cur));
        timerRef.current = setTimeout(() => {
          step(idx + 1);
        }, 650);
      };

      const safetyMs = Math.max(5000, Math.min(12000, speechText.length * 140 + 2500));
      safetyRef.current = setTimeout(advanceOnce, safetyMs);
      say(speechText, TTS(sc), 0.85, voice, advanceOnce);
    };
    step(startIdx);
  }, [sc]);

  const startAutoFrom = useCallback((startIdx: number, resetVisible = false) => {
    clearTimers();
    stopAllSpeech();
    const id = ++runIdRef.current;
    if (resetVisible) setN(0);
    setAutoPlay(true);
    timerRef.current = setTimeout(() => {
      runAutoFrom(startIdx, id);
    }, startIdx === 0 ? 450 : 120);
  }, [clearTimers, runAutoFrom]);

  useEffect(() => {
    clearTimers();
    stopAllSpeech();
    const id = ++runIdRef.current;
    timerRef.current = setTimeout(() => {
      runAutoFrom(0, id);
    }, 450);
    return () => {
      runIdRef.current += 1;
      clearTimers();
      stopAllSpeech();
    };
  }, [sc.id, clearTimers, runAutoFrom]);

  const speakSingle = (i: number) => {
    runIdRef.current += 1;
    clearTimers();
    setAutoPlay(false);
    setSpeakingIdx(i);
    const l = sc.lines[i];
    const id = runIdRef.current;
    say(tokSpeech(dramaTlOf(sc.id), l.tokens), TTS(sc), 0.85, LOOK_VOICE[sc.cast[l.who].look], () => {
      if (runIdRef.current === id) setSpeakingIdx((cur) => (cur === i ? null : cur));
    });
  };

  const toggle = (i: number) => {
    const opening = !open.includes(i);
    if (opening) stopAuto();
    follow.current = false;
    setOpen(opening ? [...open, i] : open.filter((x) => x !== i));
  };

  return (
    <>
      <ScrollView ref={scroll} onContentSizeChange={() => { if (follow.current) scroll.current?.scrollToEnd({ animated: true }); }} contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 16 }}>
        <Card style={{ padding: 14, marginBottom: 14, flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ flex: 1, fontSize: 14.5, color: C.text, fontWeight: '600' }}>{sc.sub[nl]}</Text>
          <Pressable onPress={() => setMeaning(!meaning)} hitSlop={8} style={{ backgroundColor: C.coralSoft, borderRadius: 12, paddingHorizontal: 10, paddingVertical: 6, marginLeft: 10 }}>
            <Text style={{ fontSize: 12.5, fontWeight: '700', color: C.coralText }}>{meaning ? (ko ? '뜻 숨기기' : 'Hide meaning') : ko ? '뜻 보기' : 'Show meaning'}</Text>
          </Pressable>
        </Card>
        {n === 0 ? (
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 28, marginTop: 30 }}>
            {(['A', 'B'] as const).map((k) => (
              <View key={k} style={{ alignItems: 'center' }}>
                <Person look={sc.cast[k].look} tl={dramaTlOf(sc.id)} size={132} ring={k === 'B' ? C.coral : '#fff'} />
                <Text style={{ fontSize: 17, fontWeight: '800', color: C.text, marginTop: 12 }}>{sc.cast[k].name}</Text>
                <Text style={{ fontSize: 14, color: C.sub, marginTop: 2 }}>{NAME_READING[sc.cast[k].name]}</Text>
              </View>
            ))}
          </View>
        ) : null}
        {sc.lines.slice(0, n).map((l, i) => {
          const b = l.who === 'B', shown = open.includes(i), active = speakingIdx === i;
          const face = <View style={{ marginLeft: b ? 8 : 0, marginRight: b ? 0 : 8 }}><Person look={sc.cast[l.who].look} tl={dramaTlOf(sc.id)} size={58} ring={active || b ? C.coral : '#fff'} /></View>;
          return (
            <View key={i} style={{ flexDirection: 'row', alignItems: 'flex-start', alignSelf: b ? 'flex-end' : 'flex-start', maxWidth: '94%', marginBottom: 12 }}>
              {!b ? face : null}
              <View style={{ flexShrink: 1, alignItems: b ? 'flex-end' : 'flex-start' }}>
                <Text style={{ fontSize: 12, color: active ? C.coralText : C.sub, fontWeight: active ? '800' : '400', marginBottom: 3 }}>
                  {l.who} · {sc.cast[l.who].name}{active ? ' 🔊' : ''}
                </Text>
                <View style={{ backgroundColor: b ? '#FCDCD5' : '#fff', borderRadius: 16, borderWidth: active ? 2 : 0, borderColor: active ? C.coral : 'transparent', padding: 12, ...shadow }}>
                  <Tap onPress={() => speakSingle(i)}>
                    <Han tokens={joined(l.tokens)} size={19} center={false} />
                    {meaning ? <Text style={{ fontSize: 13, color: C.sub, marginTop: 2 }}>{l.meaning[nl]}</Text> : null}
                  </Tap>
                  <Pressable onPress={() => toggle(i)} hitSlop={6} accessibilityRole="button" accessibilityState={{ expanded: shown }}
                    style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginTop: 9, backgroundColor: b ? '#fff' : C.coralSoft, borderRadius: 11, paddingHorizontal: 10, paddingVertical: 5 }}>
                    <Ionicons name="bulb-outline" size={14} color={C.coralText} />
                    <Text style={{ fontSize: 12.5, fontWeight: '700', color: C.coralText, marginHorizontal: 4 }}>{ko ? '뜻풀이' : 'Explain'}</Text>
                    <Ionicons name={shown ? 'chevron-up' : 'chevron-down'} size={13} color={C.coralText} />
                  </Pressable>
                  {shown ? <LineHelp sc={sc} line={l} /> : null}
                </View>
              </View>
              {b ? face : null}
            </View>
          );
        })}
      </ScrollView>
      <View style={{ paddingHorizontal: 22, paddingTop: 8, paddingBottom: 18, gap: 8 }}>
        {end ? (
          <>
            <Pressable
              onPress={() => startAutoFrom(0, true)}
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: 10,
                borderRadius: 16,
                backgroundColor: '#FFF5F1',
                borderWidth: 1.5,
                borderColor: '#FFC9B5',
                borderBottomWidth: 3.5,
                borderBottomColor: '#F5A58A',
              }}
            >
              <Text style={{ fontSize: 14, fontWeight: '800', color: C.coralText }}>
                {ko ? '🔁 처음부터 자동 재생' : '🔁 Auto-replay from start'}
              </Text>
            </Pressable>
            <CTA label={ko ? '핵심 표현 보기' : 'Key expressions'} onPress={onNext} />
          </>
        ) : autoPlay ? (
          <>
            <CTA
              label={ko ? `⏸ 일시정지 · 자동 재생 중 (${n}/${sc.lines.length})` : `⏸ Pause auto-play (${n}/${sc.lines.length})`}
              arrow={false}
              onPress={stopAuto}
            />
            <Pressable onPress={() => { stopAuto(); onNext(); }} style={{ alignItems: 'center', paddingVertical: 6 }}>
              <Text style={{ fontSize: 13.5, fontWeight: '700', color: C.sub }}>
                {ko ? '핵심 표현으로 바로 가기 →' : 'Skip to key expressions →'}
              </Text>
            </Pressable>
          </>
        ) : (
          <>
            <CTA
              label={ko ? `▶ 자동 재생 이어하기 (${n}/${sc.lines.length})` : `▶ Resume auto-play (${n}/${sc.lines.length})`}
              arrow={false}
              onPress={() => startAutoFrom(n)}
            />
            <Pressable
              onPress={() => {
                follow.current = true;
                setN(n + 1);
                speakSingle(n);
              }}
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: 10,
                borderRadius: 16,
                backgroundColor: '#FFF5F1',
                borderWidth: 1.5,
                borderColor: '#FFC9B5',
                borderBottomWidth: 3.5,
                borderBottomColor: '#F5A58A',
              }}
            >
              <Text style={{ fontSize: 14, fontWeight: '800', color: C.coralText }}>
                {ko ? '다음 대사 1줄만 보기' : 'Show 1 next line'}
              </Text>
            </Pressable>
          </>
        )}
      </View>
    </>
  );
}

function Words({ sc, onNext }: { sc: DramaScene; onNext: () => void }) {
  const { s } = useStore();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  const showPy = dramaTlOf(sc.id) === 'zh' && s.showHintsDefault !== false;
  return (
    <>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 16 }}>
        {sc.words.map((w) => (
          <Card key={w.t} style={{ padding: 16, marginBottom: 10, flexDirection: 'row' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 22, fontWeight: '800', color: C.text }}>{w.t} <Text style={{ fontSize: 14, fontWeight: '400', color: C.sub }}>{w.r}</Text></Text>
              <Text style={{ fontSize: 15.5, fontWeight: '700', color: C.coralText, marginTop: 3 }}>{w.m[nl]}</Text>
              <ZhAnnotatedText text={w.note[nl]} showPinyin={showPy} style={{ fontSize: 13.5, color: C.sub, marginTop: 5, lineHeight: 20 }} pinyinStyle={{ fontSize: 12 }} />
            </View>
            <SpeakerBtn onPress={() => say(wordSpeech(dramaTlOf(sc.id), w.t, w.r), TTS(sc))} />
          </Card>
        ))}
        <Text style={{ fontSize: 16, fontWeight: '800', color: C.text, marginTop: 10, marginBottom: 10 }}>{ko ? '중요 문법' : 'Key grammar'}</Text>
        {sc.grammar.map(({ key, line }) => ({ ...DRAMA[dramaTlOf(sc.id)].grammar[key], example: sc.lines[line].tokens, meaning: sc.lines[line].meaning })).map((g) => (
          <Card key={g.title.en} style={{ padding: 16, marginBottom: 10 }}>
            <ZhAnnotatedText text={g.title[nl]} showPinyin={showPy} style={{ fontSize: 19, fontWeight: '800', color: C.text }} pinyinStyle={{ fontSize: 14.5 }} />
            <ZhAnnotatedText text={g.text[nl]} showPinyin={showPy} style={{ fontSize: 13.5, color: C.sub, marginTop: 5, marginBottom: 10, lineHeight: 20 }} pinyinStyle={{ fontSize: 12 }} />
            <Tap onPress={() => say(tokSpeech(dramaTlOf(sc.id), g.example), TTS(sc))}>
              <View style={{ backgroundColor: C.coralSoft, borderRadius: 14, padding: 12 }}>
                <Han tokens={joined(g.example)} size={18} center={false} />
                <Text style={{ fontSize: 13, color: C.sub }}>{g.meaning[nl]}</Text>
              </View>
            </Tap>
          </Card>
        ))}
      </ScrollView>
      <View style={{ paddingHorizontal: 22, paddingTop: 8, paddingBottom: 18 }}>
        <CTA label={ko ? `퀴즈 ${DRAMA_SIZE}문제 풀기` : `Take the ${DRAMA_SIZE}-question quiz`} onPress={onNext} />
      </View>
    </>
  );
}

/** Reading question about the story or a situation (the other question types come from the daily course). */
function PickQuiz({ q, sc, locked, onAnswer }: { q: Quiz; sc: DramaScene; locked: boolean; onAnswer: (ok: boolean, answer: string) => void }) {
  const { s } = useStore();
  const nl = s.nl ?? 'en';
  const [pickedState, setPickedState] = useState<{ id: string; v: number | null }>({ id: q.id, v: null });
  const picked = pickedState.id === q.id ? pickedState.v : null;
  const setPicked = (v: number | null) => setPickedState({ id: q.id, v });
  const { options: opts, answer: ans } = useMemo(
    () => shuffleOptions(q.options as { ko: string; en: string }[], q.answer as number),
    [q],
  );
  // Japanese: only the scene's own words have a written reading (a dictionary would guess the wrong one)
  const read = (t: string) => (dramaTlOf(sc.id) === 'zh' ? pinyinOf(t) : sc.words.find((w) => w.t === t)?.r);
  const question = (q.q as { ko: string; en: string })[nl], reading = read(question);
  return (
    <>
      <Card style={{ flex: 1, minHeight: 220, padding: 24, marginBottom: 18, justifyContent: 'center' }}>
        <Text style={{ fontSize: 20, fontWeight: '700', color: C.text, textAlign: 'center', lineHeight: 29 }}>{question}</Text>
        {reading ? <Text style={{ fontSize: 15, color: C.sub, textAlign: 'center', marginTop: 8 }}>{reading}</Text> : null}
      </Card>
      {opts.map((o, i) => (
        <Option key={i} n={i + 1} title={o[nl]} sub={read(o[nl])} onPress={locked ? undefined : () => { setPicked(i); const right = opts[ans][nl], r = read(right); onAnswer(i === ans, r ? `${right} (${r})` : right); }}
          state={!locked ? 'idle' : i === ans ? 'correct' : i === picked ? 'wrong' : 'dim'} />
      ))}
    </>
  );
}

function DramaQuiz({ sc, onReview }: { sc: DramaScene; onReview: () => void }) {
  const { s, set } = useStore();
  const { sub, isAdmin, plan } = useSubscription();
  const nav = useNav();
  const { height } = useScreenSize();
  const nl = s.nl ?? 'en', ko = nl === 'ko';
  const tl = dramaTlOf(sc.id);
  const curIdx = DRAMA[tl].scenes.findIndex((x) => x.id === sc.id);
  const nextSc = curIdx >= 0 && curIdx + 1 < DRAMA[tl].scenes.length ? DRAMA[tl].scenes[curIdx + 1] : null;
  const nextBlocked = !!nextSc && !canAccessDramaScenario(sub, curIdx + 1, (curIdx + 1) % GROUP, isAdmin);
  const [quiz, setQuiz] = useState(() => dramaQuiz(sc));
  const [tries, setTries] = useState(0);
  const [i, setI] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [res, setRes] = useState<{ ok: boolean; answer: string } | null>(null);
  useLayoutEffect(() => { stopAllSpeech(); }, [i]);
  const q = quiz.quizzes[i], total = quiz.quizzes.length;
  const ok = wrong <= DRAMA_MAX_WRONG;
  const answer = (right: boolean, text: string) => {
    if (res) return;
    playSfx(right ? 'correct' : 'wrong', s.sound);
    setRes({ ok: right, answer: text });
    if (!right) setWrong(wrong + 1);
  };
  const next = () => {
    setRes(null); setI(i + 1);
    if (i + 1 < total) return;
    playSfx(ok ? 'perfect' : 'fail', s.sound);
    if (ok && !s.drama.includes(sc.id)) set({ drama: [...s.drama, sc.id], xp: s.xp + PASS_XP, weekXp: s.weekXp.map((x, d) => (d === todayIdx() ? x + PASS_XP : x)) });
  };
  const retry = () => { setQuiz(dramaQuiz(sc)); setTries(tries + 1); setI(0); setWrong(0); setRes(null); };
  const toList = () => nav.reset({ name: 'tabs', tab: 'drama' });

  if (!q) {
    return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        {ok ? <FullMascot k={LANGS[dramaTlOf(sc.id)].img.done} maxH={height * 0.42} /> : <View style={{ alignItems: 'center', paddingTop: 60 }}><Mascot k={LANGS[dramaTlOf(sc.id)].img.peek} width={170 * IMG[LANGS[dramaTlOf(sc.id)].img.peek].ar} /></View>}
        <View style={{ paddingHorizontal: 24, marginTop: 12 }}>
          <Text style={{ fontSize: 28, fontWeight: '800', color: C.coralText, textAlign: 'center' }}>{ok ? (ko ? '통과했어요!' : 'You passed!') : ko ? '한 번만 더 해 봐요' : 'One more try'}</Text>
          <Text style={{ fontSize: 16, fontWeight: '600', color: C.text, textAlign: 'center', marginTop: 10 }}>{ko ? `${total}문제 중 ${total - wrong}개 정답` : `${total - wrong} of ${total} correct`}</Text>
          <Text style={{ fontSize: 14.5, color: C.sub, textAlign: 'center', marginTop: 8, lineHeight: 22 }}>
            {ok ? (ko ? '다음 상황으로 갈 수 있어요.' : 'You can go on to the next scene.') : ko ? `${DRAMA_MAX_WRONG + 1}개 이상 틀리면 다음 상황이 열리지 않아요.\n문제는 매번 새로 섞여요.` : `The next scene stays closed with ${DRAMA_MAX_WRONG + 1} or more wrong.\nThe questions change every time.`}
          </Text>
        </View>
        <View style={{ flex: 1 }} />
        {ok && nextBlocked && nextSc ? (
          <Card style={{ marginHorizontal: 22, marginBottom: 12, padding: 16, borderWidth: 1.5, borderColor: '#FFC4CB', backgroundColor: '#FFF9FA' }}>
            <Text style={{ fontSize: 11.5, fontWeight: '800', color: '#E24A63', letterSpacing: 0.3 }}>
              {ko ? `🎬 다음 화 예고 · ${nextSc.sub.ko}` : `🎬 Next Episode Teaser · ${nextSc.sub.en}`}
            </Text>
            <Text style={{ fontSize: 18, fontWeight: '800', color: C.text, marginTop: 4 }}>{nextSc.title}</Text>
            {nextSc.lines[0] ? (
              <View style={{ marginTop: 10, backgroundColor: '#fff', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, borderWidth: 1, borderColor: C.lineSoft }}>
                <Text style={{ fontSize: 14.5, fontWeight: '700', color: C.text }}>
                  “{nextSc.lines[0].tokens.map((t) => t.t).join(tl === 'zh' || tl === 'ja' ? '' : ' ').replace(/ ([.,?!])/g, '$1')}”
                </Text>
                <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 3 }}>
                  {nextSc.lines[0].meaning[nl]}
                </Text>
              </View>
            ) : null}
          </Card>
        ) : null}
        <View style={{ padding: 22, paddingTop: ok && nextBlocked && nextSc ? 4 : 22, gap: 10 }}>
          {ok ? (
            <>
              {nextBlocked ? (
                <CTA label={ko ? '✨ 이 흐름 이어서 다음 화 열기' : '✨ Unlock Next Episode'} icon="sparkles" onPress={() => nav.push({ name: 'pricing', reason: 'drama', recommended: plan === 'free' ? 'pro' : 'plus' })} />
              ) : null}
              <CTA label="Continue" onPress={toList} />
            </>
          ) : (
            <>
              <CTA label={ko ? '다시 풀기' : 'Try again'} arrow={false} onPress={retry} />
              <Pressable onPress={onReview} style={{ alignItems: 'center', paddingVertical: 10 }}><Text style={{ color: C.coralText, fontWeight: '700', fontSize: 15 }}>{ko ? '대화 다시 보기' : 'See the dialogue again'}</Text></Pressable>
            </>
          )}
        </View>
      </View>
    );
  }
  const key = `${tries}-${q.id}`;
  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 22, paddingTop: 12 }}>
        <RoundIcon name="close" size={34} onPress={toList} />
        <Progress value={(i + (res ? 1 : 0)) / total} style={{ flex: 1, marginLeft: 12 }} />
        <Text style={{ marginLeft: 10, color: ok ? C.sub : C.coralText, fontWeight: '700', fontSize: 13 }}>✕ {wrong}/{DRAMA_MAX_WRONG}</Text>
      </View>
      <Text style={{ textAlign: 'center', color: C.sub, fontSize: 13, marginTop: 8 }}>{i + 1}/{total}</Text>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 18, paddingTop: 14, paddingBottom: 8 }}>
        {q.type === 'pick' ? <PickQuiz sc={sc} key={key} q={q} locked={!!res} onAnswer={answer} /> : <QuizView key={key} q={q} p={quiz.pack} nl={nl} locked={!!res} onAnswer={answer} />}
      </ScrollView>
      {res ? (
        <View style={{ paddingHorizontal: 22, paddingBottom: 18, paddingTop: 6 }}>
          <Feedback ok={res.ok} nl={nl} answer={res.answer} />
          <CTA label="Continue" arrow={false} onPress={next} />
        </View>
      ) : null}
    </Screen>
  );
}
