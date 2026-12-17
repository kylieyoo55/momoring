import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LANGS, LANG_ORDER, NL, targetsFor } from '../content';
import { ExamArt, Flag, SpeakArt, Stage, Bubble } from '../art';
import { tr } from '../i18n';
import { IMG, ImgKey } from '../images';
import { useNav } from '../nav';
import { Level, useStore } from '../store';
import { C } from '../theme';
import { Card, ExamChip, FlatCTA, FullMascot, Img, Mascot, Option, Progress, RoundIcon, Screen, Tap, say, st } from '../ui';

function Footer({ children }: { children: React.ReactNode }) {
  const ins = useSafeAreaInsets();
  return <View style={{ paddingHorizontal: 22, paddingTop: 10, paddingBottom: Math.max(ins.bottom, 16) }}>{children}</View>;
}

function Header({ title, sub, onBack }: { title: string; sub: string; onBack?: () => void }) {
  return (
    <View style={{ paddingTop: 18, paddingHorizontal: 22, marginBottom: 16 }}>
      {onBack ? <View style={{ position: 'absolute', left: 14, top: 14, zIndex: 2 }}><RoundIcon name="chevron-back" size={34} color={C.coral} onPress={onBack} /></View> : null}
      <Text style={[st.h1, onBack ? { paddingHorizontal: 34, fontSize: 22 } : null]}>{title}</Text>
      <Text style={st.h1sub}>{sub}</Text>
    </View>
  );
}

const sel = (on: boolean) => (on ? { borderColor: C.coral, borderWidth: 2.5 } : { borderColor: 'transparent', borderWidth: 2.5 });

/* ---------- 0. Which language do you speak? ---------- */
export function NativeScreen() {
  const { s, set } = useStore();
  const nav = useNav();
  const [nl, setNl] = useState<NL>(s.nl ?? 'en');
  const [name, setName] = useState(s.name);
  const opts: { code: NL; flag: ImgKey; title: string; sub: string }[] = [
    { code: 'en', flag: 'flag_us', title: 'English', sub: 'I speak English' },
    { code: 'ko', flag: 'flag_kr', title: '한국어', sub: 'Korean · 한국어를 해요' },
  ];
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }} keyboardShouldPersistTaps="handled">
        <Header title="Welcome to Momoring!" sub={tr('speakTitle', nl)} />
        <Card style={{ marginHorizontal: 22, marginTop: 52 }}>
          <Stage height={120} pop={40}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center' }}>
              {LANG_ORDER.map((c, i) => (
                <Mascot key={c} k={LANGS[c].img.peek} width={i === 2 ? 100 : 74} style={{ marginHorizontal: -8, zIndex: i === 2 ? 2 : 1 }} />
              ))}
            </View>
            <Bubble text="Hello!" style={{ left: 10, top: 6 }} />
            <Bubble text="안녕하세요!" style={{ right: 10, top: 6 }} />
          </Stage>
        </Card>
        <View style={{ paddingHorizontal: 22, marginTop: 18 }}>
          {opts.map((o) => (
            <Tap key={o.code} onPress={() => setNl(o.code)} style={{ marginBottom: 12 }}>
              <View style={[st.card, sel(nl === o.code), { flexDirection: 'row', alignItems: 'center', padding: 16 }]}>
                <View style={{ marginRight: 14 }}><Flag k={o.flag} h={26} /></View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 19, fontWeight: '700', color: C.text }}>{o.title}</Text>
                  <Text style={{ fontSize: 13.5, color: C.sub, marginTop: 2 }}>{o.sub}</Text>
                </View>
                <Ionicons name={nl === o.code ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={nl === o.code ? C.coral : C.muted} />
              </View>
            </Tap>
          ))}
          <Text style={{ fontSize: 15, fontWeight: '600', color: C.text, marginTop: 8, marginBottom: 8 }}>{tr('nameLabel', nl)}</Text>
          <TextInput value={name} onChangeText={setName} placeholder={tr('namePh', nl)} placeholderTextColor={C.muted}
            style={[st.card, { paddingHorizontal: 16, height: 50, fontSize: 16, color: C.text }]} />
        </View>
      </ScrollView>
      <Footer>
        <FlatCTA label="Continue" onPress={() => { set({ nl, name: name.trim() || 'Kris' }); nav.push({ name: 'language' }); }} />
      </Footer>
    </Screen>
  );
}

/* ---------- 1. Choose Your Language ---------- */
export function LanguageScreen() {
  const { s, set } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const list = targetsFor(nl);
  const [tl, setTl] = useState(s.tl && list.includes(s.tl) ? s.tl : null);
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 12 }}>
        <Header title="Choose Your Language" sub={tr('chooseLangSub', nl)} onBack={nav.back} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 22 }}>
          {list.map((c) => {
            const L = LANGS[c];
            return (
              <Tap key={c} onPress={() => setTl(c)} style={{ width: '47%', marginTop: 58, marginBottom: 4 }}>
                <View style={[st.card, sel(tl === c)]}>
                  <Stage height={92} pop={58} tint={L.tint}>
                    <Mascot k={L.img.peek} width={148 * IMG[L.img.peek].ar} />
                  </Stage>
                  <View style={{ paddingHorizontal: 12, paddingVertical: 11 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}><Flag k={L.img.flag} h={15} /><Text style={{ fontSize: 17, fontWeight: '700', color: C.text, marginLeft: 7 }}>{L.country}</Text></View>
                    <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 3 }}>{L.sub}</Text>
                  </View>
                </View>
              </Tap>
            );
          })}
        </View>
      </ScrollView>
      <Footer>
        <FlatCTA label="Continue" disabled={!tl} onPress={() => { set({ tl, exam: null }); nav.push({ name: 'goal' }); }} />
      </Footer>
    </Screen>
  );
}

/* ---------- 2. Choose Your Goal ---------- */
export function GoalScreen() {
  const { s, set } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const L = LANGS[s.tl ?? 'zh'];
  const [goal, setGoal] = useState(s.goal);
  const [exam, setExam] = useState<string | null>(s.exam);
  const pick = (g: 'speak' | 'exam') => { setGoal(g); if (g === 'exam' && !exam) setExam(L.exams[0].label); };
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 12 }}>
        <Header title="Choose Your Goal" sub={tr('goalSub', nl)} onBack={nav.back} />
        <View style={{ paddingHorizontal: 22 }}>
          <Tap onPress={() => pick('speak')} style={{ marginTop: 46, marginBottom: 4 }}>
            <View style={[st.card, sel(goal === 'speak')]}>
              <SpeakArt L={L} nl={nl} />
              <View style={{ padding: 14 }}>
                <Text style={s2.goalT}>Speak with Locals</Text>
                <Text style={s2.goalS}>{tr('speakLocals', nl)}</Text>
              </View>
            </View>
          </Tap>
          <Tap onPress={() => pick('exam')} style={{ marginTop: 56 }}>
            <View style={[st.card, sel(goal === 'exam')]}>
              <ExamArt L={L} />
              <View style={{ padding: 14 }}>
                <Text style={s2.goalT}>Exam Prep{tr('examPrep', nl)}</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                  {L.exams.map((e) => (
                    <ExamChip key={e.label} label={e.label} color={e.color} active={goal === 'exam' && exam === e.label} onPress={() => { setGoal('exam'); setExam(e.label); }} />
                  ))}
                </View>
              </View>
            </View>
          </Tap>
        </View>
      </ScrollView>
      <Footer>
        <FlatCTA label="Continue" disabled={!goal} onPress={() => { set({ goal, exam: goal === 'exam' ? exam : null }); nav.push({ name: 'level' }); }} />
      </Footer>
    </Screen>
  );
}

/* ---------- 3. How much do you know? ---------- */
const LEVELS: { lv: Level; title: string; k: 'beginner' | 'elementary' | 'intermediate' | 'advanced'; img: ImgKey }[] = [
  { lv: 'A1', title: 'Beginner', k: 'beginner', img: 'icon_beginner' },
  { lv: 'A2', title: 'Elementary', k: 'elementary', img: 'icon_elementary' },
  { lv: 'B1', title: 'Intermediate', k: 'intermediate', img: 'icon_intermediate' },
  { lv: 'C1', title: 'Advanced', k: 'advanced', img: 'icon_advanced' },
];

export function LevelScreen() {
  const { s, set } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const [lv, setLv] = useState<Level | null>(s.level);
  const L = LANGS[s.tl ?? 'zh'];
  const [entry, setEntry] = useState<'test' | 'basics' | null>(null);
  const Tile = ({ on, onPress, img, title, sub }: { on: boolean; onPress: () => void; img: ImgKey; title: string; sub: string }) => (
    <Tap onPress={onPress} style={{ width: '48%', marginBottom: 12 }}>
      <View style={[st.card, sel(on), { alignItems: 'center', paddingVertical: 12, paddingHorizontal: 6 }]}>
        <Image source={IMG[img].src} style={{ height: 52, width: 52 * IMG[img].ar }} />
        <Text style={{ fontSize: 15.5, fontWeight: '600', color: C.text, marginTop: 6, textAlign: 'center' }}>{title}</Text>
        <Text style={{ fontSize: 11.5, color: C.sub, marginTop: 2, textAlign: 'center' }}>{sub}</Text>
      </View>
    </Tap>
  );
  const finish = () => {
    set({ level: lv ?? 'A1' });
    if (entry === 'test') nav.push({ name: 'levelTest' });
    else { set({ level: lv ?? 'A1', onboarded: true }); nav.reset({ name: 'tabs', tab: 'learn' }); }
  };
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 12 }}>
        <Header title="How much do you know?" sub={tr('knowSub', nl)} onBack={nav.back} />
        <View style={{ alignItems: 'center', marginBottom: -16, zIndex: 3 }}>
          <Mascot k={L.img.peek} width={190 * IMG[L.img.peek].ar} />
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 22 }}>
          {LEVELS.map((l) => (
            <Tile key={l.lv} on={lv === l.lv} onPress={() => setLv(l.lv)} img={l.img} title={l.title} sub={tr(l.k, nl)} />
          ))}
          <Tile on={entry === 'test'} onPress={() => setEntry('test')} img="icon_leveltest" title="Take Quick Level Test" sub={tr('levelTest', nl)} />
          <Tile on={entry === 'basics'} onPress={() => setEntry('basics')} img="icon_basics" title="Start from Basics" sub={tr('basics', nl)} />
        </View>
        {entry === 'test' ? (
          <Text style={{ marginHorizontal: 22, marginTop: 4, fontSize: 13, color: C.sub, textAlign: 'center' }}>{tr('testGeneral', nl)}</Text>
        ) : null}
      </ScrollView>
      <Footer>
        <FlatCTA label="Continue" disabled={!lv && !entry} onPress={finish} />
      </Footer>
    </Screen>
  );
}

/* ---------- 3b. Quick level test ---------- */
export function LevelTestScreen() {
  const { s, set } = useStore();
  const nav = useNav();
  const nl = s.nl ?? 'en';
  const L = LANGS[s.tl ?? 'zh'];
  const qs = useMemo(() => [0, 2, 4, 3, 1].map((w) => ({ w, opts: shuffle([w, ...pickOthers(w, 3)]) })), []);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= qs.length;
  if (done) {
    const lv: Level = score >= 5 ? 'A2' : 'A1';
    return (
      <View style={{ flex: 1, backgroundColor: C.bg }}>
        <FullMascot k={L.img.done} fadeFrom={0.38} />
        <View style={{ flex: 1, justifyContent: 'flex-end' }}>
          <Text style={{ color: '#fff', fontSize: 30, fontWeight: '800', textAlign: 'center', textShadowColor: 'rgba(160,60,40,0.55)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 6 }}>{tr('levelResult', nl)}</Text>
          <Text style={{ color: '#fff', fontSize: 16, textAlign: 'center', marginTop: 4, marginBottom: 18, textShadowColor: 'rgba(160,60,40,0.55)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 6 }}>{score} / {qs.length}</Text>
        </View>
        <Card style={{ marginHorizontal: 22, padding: 20, alignItems: 'center' }}>
          <Text style={{ fontSize: 38, fontWeight: '800', color: C.coralText }}>{lv}</Text>
          <Text style={{ fontSize: 15, color: C.sub, marginTop: 6, textAlign: 'center' }}>{tr('levelStart', nl)}</Text>
          <Text style={{ fontSize: 13.5, color: C.sub, marginTop: 4, textAlign: 'center' }}>{tr('levelGeneral', nl)}</Text>
        </Card>
        <View style={{ height: 24 }} />
        <Footer><FlatCTA label="Continue" onPress={() => { set({ level: lv, onboarded: true, goal: 'speak', exam: null }); nav.reset({ name: 'tabs', tab: 'learn' }); }} /></Footer>
      </View>
    );
  }
  const q = qs[i];
  const W = L.words[q.w];
  return (
    <Screen>
      <View style={{ paddingHorizontal: 22, paddingTop: 16 }}>
        <Text style={{ textAlign: 'center', color: C.sub, fontSize: 14 }}>Quick Level Test · {i + 1}/{qs.length}</Text>
        <Progress value={(i + 1) / qs.length} style={{ marginTop: 10 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 22 }}>
        <Card style={{ padding: 20, marginBottom: 16 }}>
          <Text style={{ fontSize: 34, fontWeight: '800', color: C.text }} onPress={() => say(W.t, L.tts)}>{W.t}</Text>
          {W.r ? <Text style={{ color: C.sub, marginTop: 4 }}>/{W.r}/</Text> : null}
        </Card>
        {q.opts.map((o, k) => (
          <Option key={o} n={k + 1} title={L.words[o].m[nl]}
            state={picked === null ? 'idle' : o === q.w ? 'correct' : picked === o ? 'wrong' : 'dim'}
            onPress={() => { if (picked !== null) return; setPicked(o); if (o === q.w) setScore(score + 1); }} />
        ))}
      </ScrollView>
      <Footer><FlatCTA label="Continue" disabled={picked === null} onPress={() => { setPicked(null); setI(i + 1); }} /></Footer>
    </Screen>
  );
}

export function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}
export function pickOthers(w: number, n: number, total = 6) {
  return shuffle([...Array(total).keys()].filter((x) => x !== w)).slice(0, n);
}

const s2 = StyleSheet.create({
  goalT: { fontSize: 18, fontWeight: '600', color: C.text },
  goalS: { fontSize: 14, color: C.sub, marginTop: 3 },
});
