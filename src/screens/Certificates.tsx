// Official Momoring Certificate claim (printing name prompt), viewer, PDF/HTML download,
// email delivery, and Admin Certificate Management & Download dashboard.
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import {
  CEFR_LEVELS,
  Certificate,
  ClaimSpec,
  certLangName,
  downloadCertificate,
  makeCertificateId,
  printCertificate,
  sendCertificateEmail,
} from '../certificates';
import { useScreenSize } from '../components/DeviceFrame';
import { LANGS, type NL, type TL } from '../content';
import { collection, getDocs, limit, query } from 'firebase/firestore';
import { useAuth } from '../lib/auth';
import { firestoreDb } from '../lib/firebase';
import { useNav } from '../nav';
import { playSfx } from '../sfx';
import { courseKey, todayStr, useDisplayName, useStore } from '../store';
import { C, shadow } from '../theme';
import { CTA, Card, FullMascot, RoundIcon, Screen } from '../ui';

/* ---------- On-screen official diploma preview ---------- */
function CertificateCard({ cert, nl }: { cert: Certificate; nl: NL }) {
  const ko = nl === 'ko';
  const langLabel = certLangName(cert.tl, nl);
  const trackLabel = cert.track === 'exam'
    ? (cert.tl === 'ja' ? 'JLPT'
      : cert.tl === 'id' ? (/OPI/i.test(cert.levelKey + cert.levelTitleEn) ? 'OPI' : 'UKBI')
      : cert.tl === 'tr' ? (/TYS/i.test(cert.levelKey + cert.levelTitleEn) ? 'TYS' : 'FLEX')
      : cert.tl === 'en' ? (/S&W/i.test(cert.levelKey + cert.levelTitleEn) ? 'TOEIC S&W' : 'TOEIC L&R')
      : 'HSK')
    : ko ? '일상회화 코스' : 'General Course';
  return (
    <View style={[{ backgroundColor: '#FFFDF9', borderRadius: 20, borderWidth: 4, borderColor: C.coral, padding: 8 }, shadow]}>
      <View style={{ borderRadius: 14, borderWidth: 1.5, borderColor: '#D8A657', paddingVertical: 20, paddingHorizontal: 16, alignItems: 'center' }}>
        <Text style={{ fontSize: 10.5, fontWeight: '800', letterSpacing: 2.5, color: C.coralText }}>MOMORING LANGUAGE ACADEMY</Text>
        <Text style={{ fontSize: 20, fontWeight: '800', color: C.text, letterSpacing: 1, marginTop: 4, textAlign: 'center' }}>
          CERTIFICATE OF COMPLETION
        </Text>
        <Text style={{ fontSize: 12, color: C.sub, marginTop: 2 }}>
          {ko ? `수료증 · ${langLabel} · ${trackLabel}` : `${langLabel} · ${trackLabel}`}
        </Text>

        <Text style={{ fontSize: 11, color: '#8C7C76', marginTop: 14, textAlign: 'center' }}>
          {ko ? '아래 학습자는 본 과정을 성실히 수료하였음을 증명합니다' : 'THIS CERTIFIES THAT'}
        </Text>
        <View style={{ borderBottomWidth: 2, borderBottomColor: '#D8A657', paddingHorizontal: 20, paddingBottom: 4, marginTop: 6, minWidth: 180, alignItems: 'center' }}>
          <Text style={{ fontSize: 26, fontWeight: '800', color: '#1E1715', textAlign: 'center' }}>
            {cert.printName || (ko ? '이름 입력' : 'Your Name')}
          </Text>
        </View>

        <View style={{ marginTop: 12, backgroundColor: '#FFF0EB', borderWidth: 1, borderColor: '#F3B4A7', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 5 }}>
          <Text style={{ fontSize: 13, fontWeight: '800', color: C.coralText, textAlign: 'center' }}>
            CEFR {cert.cefr} · {cert.levelTitleKo} ({cert.levelTitleEn})
          </Text>
        </View>
        <Text style={{ fontSize: 12.5, color: C.sub, textAlign: 'center', marginTop: 8, lineHeight: 18 }}>
          {ko ? cert.summaryKo : cert.summaryEn}
        </Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', alignSelf: 'stretch', marginTop: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#EADAD2' }}>
          <View>
            <Text style={{ fontSize: 9.5, fontWeight: '700', color: '#9C8B84', letterSpacing: 1 }}>ISSUED</Text>
            <Text style={{ fontSize: 12, fontWeight: '700', color: C.text, marginTop: 1 }}>{cert.issuedAt}</Text>
          </View>
          <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: '#E3A93E', borderWidth: 2, borderColor: '#FFF5D6', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 11, fontWeight: '800', color: '#fff' }}>{cert.cefr}</Text>
            <Text style={{ fontSize: 7.5, fontWeight: '700', color: '#FFF6D8' }}>VERIFIED</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontSize: 9.5, fontWeight: '700', color: '#9C8B84', letterSpacing: 1 }}>ID</Text>
            <Text style={{ fontSize: 10.5, fontWeight: '700', color: C.text, marginTop: 1 }}>{cert.id}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

/* ---------- Action bar (Print PDF, Download file, Send email) ---------- */
function CertificateActions({ cert, nl, defaultEmail }: { cert: Certificate; nl: NL; defaultEmail: string }) {
  const ko = nl === 'ko';
  const [emailInput, setEmailInput] = useState(cert.email || defaultEmail);
  const [showEmail, setShowEmail] = useState(false);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState('');

  const onPrint = async () => {
    await printCertificate(cert);
    setNotice(ko ? '인쇄 / PDF 저장 창을 열었습니다.' : 'Opened print / Save as PDF window.');
  };
  const onDownload = async () => {
    await downloadCertificate(cert);
    setNotice(ko ? '수료증 파일(.html)을 다운로드했습니다. 브라우저에서 열어 PDF로 인쇄할 수 있어요.' : 'Downloaded certificate file (.html). Open in browser to print or save as PDF.');
  };
  const onSendEmail = async () => {
    const to = emailInput.trim();
    if (!to || !to.includes('@')) {
      setNotice(ko ? '올바른 이메일 주소를 입력해 주세요.' : 'Please enter a valid email address.');
      return;
    }
    setSending(true);
    try {
      const res = await sendCertificateEmail(cert, to);
      setNotice(
        res.via === 'api'
          ? (ko ? `${to}로 수료증 이메일을 발송했습니다!` : `Certificate emailed to ${to}!`)
          : (ko ? `${to}로 보내는 이메일 작성 창을 열었습니다. (수료증 파일도 함께 다운로드해 첨부하실 수 있어요)` : `Opened your email app addressed to ${to}.`),
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <View style={{ marginTop: 14, gap: 10 }}>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Pressable onPress={onPrint} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: C.coral, borderRadius: 14, paddingVertical: 13 }}>
          <Ionicons name="print-outline" size={18} color="#fff" />
          <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14, marginLeft: 6 }}>{ko ? 'PDF 인쇄' : 'Print PDF'}</Text>
        </Pressable>
        <Pressable onPress={onDownload} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.coral, borderRadius: 14, paddingVertical: 13 }}>
          <Ionicons name="download-outline" size={18} color={C.coralText} />
          <Text style={{ color: C.coralText, fontWeight: '700', fontSize: 14, marginLeft: 6 }}>{ko ? '다운로드' : 'Download'}</Text>
        </Pressable>
      </View>

      <Pressable onPress={() => setShowEmail(!showEmail)} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF5F1', borderWidth: 1, borderColor: '#F3C7BC', borderRadius: 14, paddingVertical: 12 }}>
        <Ionicons name="mail-outline" size={18} color={C.coralText} />
        <Text style={{ color: C.coralText, fontWeight: '700', fontSize: 14, marginLeft: 6 }}>{ko ? '이메일로 보내기' : 'Send by email'}</Text>
      </Pressable>

      {showEmail ? (
        <Card style={{ padding: 14 }}>
          <Text style={{ fontSize: 13, fontWeight: '700', color: C.text, marginBottom: 6 }}>{ko ? '받을 이메일 주소' : 'Recipient email'}</Text>
          <TextInput
            value={emailInput}
            onChangeText={setEmailInput}
            placeholder="name@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            style={{ backgroundColor: '#FAF5F2', borderWidth: 1, borderColor: C.line, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14.5, color: C.text }}
          />
          <Pressable disabled={sending} onPress={onSendEmail} style={{ marginTop: 10, backgroundColor: C.text, borderRadius: 12, paddingVertical: 11, alignItems: 'center', opacity: sending ? 0.6 : 1 }}>
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14 }}>{sending ? (ko ? '발송 중...' : 'Sending...') : ko ? '이메일 발송' : 'Send email'}</Text>
          </Pressable>
        </Card>
      ) : null}

      {notice ? (
        <View style={{ backgroundColor: C.greenBg, borderWidth: 1, borderColor: '#BFE8CD', borderRadius: 12, padding: 11 }}>
          <Text style={{ fontSize: 13, color: C.green, fontWeight: '600', textAlign: 'center' }}>{notice}</Text>
        </View>
      ) : null}
    </View>
  );
}

type AdminCertRow = Certificate & { learnerName?: string; userId?: string };

/* ---------- Main Certificates & Admin Manager screen ---------- */
export function CertificatesScreen({ admin = false, claim }: { admin?: boolean; claim?: ClaimSpec }) {
  const { s, set } = useStore();
  const { height } = useScreenSize();
  const displayName = useDisplayName();
  const auth = useAuth();
  const nav = useNav();
  const nl: NL = s.nl ?? 'en', ko = nl === 'ko';
  const defaultEmail = auth.session?.user.email ?? '';

  const myCerts = useMemo(() => s.certificates ?? [], [s.certificates]);
  const existingForClaim = claim ? myCerts.find((c) => c.levelKey === claim.levelKey) : undefined;

  const [claiming, setClaiming] = useState<ClaimSpec | null>(claim ?? null);
  const [showCongrats, setShowCongrats] = useState(Boolean(claim && !existingForClaim));
  const [printName, setPrintName] = useState(existingForClaim?.printName ?? displayName);
  const [selected, setSelected] = useState<Certificate | null>(null);

  // Admin state
  const isAdminView = admin && auth.isAdmin;
  const [adminCerts, setAdminCerts] = useState<AdminCertRow[]>([]);
  const [loadingAdmin, setLoadingAdmin] = useState(false);
  const [langFilter, setLangFilter] = useState<'all' | 'ja' | 'zh' | 'id' | 'tr' | 'en'>('all');
  const [search, setSearch] = useState('');
  const [quickLang, setQuickLang] = useState<'ja' | 'zh' | 'id' | 'tr' | 'en'>(s.tl === 'zh' ? 'zh' : s.tl === 'id' ? 'id' : s.tl === 'tr' ? 'tr' : s.tl === 'en' ? 'en' : 'ja');
  const [quickTrack, setQuickTrack] = useState<'speak' | 'exam'>('speak');
  const [quickBand, setQuickBand] = useState(0);
  const [quickName, setQuickName] = useState(displayName);

  useEffect(() => {
    if (!isAdminView) return;
    let alive = true;
    const load = async () => {
      setLoadingAdmin(true);
      const rows: AdminCertRow[] = myCerts.map((c) => ({ ...c, learnerName: displayName }));
      const seenIds = new Set(rows.map((r) => r.id));
      if (firestoreDb) {
        try {
          const snap = await getDocs(query(collection(firestoreDb, 'momoring_progress'), limit(200)));
          if (alive) {
            snap.forEach((docSnap) => {
              const st = (docSnap.data().state ?? {}) as { name?: string; certificates?: Certificate[] };
              for (const c of st.certificates ?? []) {
                if (!seenIds.has(c.id)) {
                  seenIds.add(c.id);
                  rows.push({ ...c, learnerName: st.name || c.printName, userId: docSnap.id });
                }
              }
            });
          }
        } catch { /* ignore if rules or network fail */ }
      }
      if (alive) {
        rows.sort((a, b) => b.issuedAt.localeCompare(a.issuedAt));
        setAdminCerts(rows);
        setLoadingAdmin(false);
      }
    };
    load();
    return () => { alive = false; };
  }, [isAdminView, myCerts, displayName]);

  const issueCert = (spec: ClaimSpec, chosenName: string) => {
    const clean = chosenName.trim() || displayName || 'Learner';
    const existing = myCerts.find((c) => c.levelKey === spec.levelKey);
    const issuedAt = existing?.issuedAt ?? todayStr();
    const cert: Certificate = {
      id: existing?.id ?? makeCertificateId(spec.tl, spec.cefr, issuedAt),
      tl: spec.tl,
      track: spec.track,
      cefr: spec.cefr,
      levelKey: spec.levelKey,
      levelTitleKo: spec.levelTitleKo,
      levelTitleEn: spec.levelTitleEn,
      summaryKo: spec.summaryKo,
      summaryEn: spec.summaryEn,
      printName: clean,
      issuedAt,
      email: defaultEmail || undefined,
      score: spec.score ?? existing?.score,
    };
    const nextList = [cert, ...myCerts.filter((c) => c.levelKey !== spec.levelKey)];
    set({ certificates: nextList });
    playSfx('perfect', s.sound);
    setClaiming(null);
    setSelected(cert);
  };

  // 0. Celebration screen before certificate name entry
  if (claiming && showCongrats) {
    return (
      <Screen>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 8 }}>
          <RoundIcon name="chevron-back" size={34} onPress={() => { if (claim) nav.back(); else { setShowCongrats(false); setClaiming(null); } }} />
          <Text style={{ fontSize: 19, fontWeight: '800', color: C.text, marginLeft: 12 }}>
            {ko ? '단계 수료 축하!' : 'Level Complete!'}
          </Text>
        </View>
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 22, paddingBottom: 24, alignItems: 'center' }}>
          <FullMascot k={LANGS[claiming.tl].img.done} maxH={height * 0.3} />
          <Text style={{ fontSize: 30, fontWeight: '800', color: C.coralText, textAlign: 'center', marginTop: 4 }}>
            🎉 {ko ? '축하합니다!' : 'Congratulations!'}
          </Text>
          <Text style={{ fontSize: 16, fontWeight: '700', color: C.text, textAlign: 'center', marginTop: 6 }}>
            {certLangName(claiming.tl, nl)} · {ko ? claiming.levelTitleKo : claiming.levelTitleEn}
          </Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <View style={{ backgroundColor: '#FFF0EB', borderWidth: 1, borderColor: '#F3B4A7', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 6 }}>
              <Text style={{ fontSize: 13, fontWeight: '800', color: C.coralText }}>CEFR {claiming.cefr}</Text>
            </View>
            {claiming.score !== undefined ? (
              <View style={{ backgroundColor: C.greenBg, borderWidth: 1, borderColor: '#BFE8CD', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 6 }}>
                <Text style={{ fontSize: 13, fontWeight: '800', color: C.green }}>{ko ? `점수 ${claiming.score}점` : `Score ${claiming.score}%`}</Text>
              </View>
            ) : null}
          </View>
          <Card style={{ padding: 18, marginTop: 20, alignSelf: 'stretch', flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
            <View style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: '#FFF0EB', alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="ribbon" size={22} color={C.coralText} />
            </View>
            <Text style={{ flex: 1, fontSize: 14.5, color: C.text, lineHeight: 22, fontWeight: '600' }}>
              {ko
                ? "🏆 수료증이 발급 가능해졌어요!\n수료증은 [프로필 / 관리자] 메뉴 안의 '내 수료증'에서 언제든 원하는 이름으로 발급·다운로드·이메일 발송할 수 있어요."
                : "🏆 Your certificate is now unlocked!\nYou can issue, download, or email it anytime from 'My Certificates' inside the Profile / Admin menu."}
            </Text>
          </Card>
          <View style={{ flex: 1, minHeight: 20 }} />
          <View style={{ alignSelf: 'stretch', gap: 10 }}>
            <CTA
              label={ko ? '프로필(수료증 메뉴)로 이동' : 'Go to Profile & Certificates'}
              icon="person-circle-outline"
              onPress={() => nav.reset({ name: 'tabs', tab: 'profile' })}
            />
            <Pressable
              onPress={() => setShowCongrats(false)}
              style={{ backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.coral, borderRadius: 16, paddingVertical: 14, alignItems: 'center' }}
            >
              <Text style={{ color: C.coralText, fontWeight: '800', fontSize: 15 }}>
                {ko ? '지금 바로 이름 입력하고 수료증 발급하기' : 'Enter name & claim certificate now'}
              </Text>
            </Pressable>
            <Pressable onPress={() => nav.back()} style={{ alignItems: 'center', paddingVertical: 10 }}>
              <Text style={{ color: C.sub, fontWeight: '700', fontSize: 14 }}>
                {ko ? '계속 학습하기' : 'Continue learning'}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </Screen>
    );
  }

  // 1. Printing name prompt screen (when claiming a newly unlocked level certificate)
  if (claiming) {
    const draft: Certificate = {
      id: existingForClaim?.id ?? makeCertificateId(claiming.tl, claiming.cefr, todayStr()),
      tl: claiming.tl,
      track: claiming.track,
      cefr: claiming.cefr,
      levelKey: claiming.levelKey,
      levelTitleKo: claiming.levelTitleKo,
      levelTitleEn: claiming.levelTitleEn,
      summaryKo: claiming.summaryKo,
      summaryEn: claiming.summaryEn,
      printName: printName.trim() || displayName,
      issuedAt: existingForClaim?.issuedAt ?? todayStr(),
      score: claiming.score,
    };
    return (
      <Screen>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 8 }}>
          <RoundIcon name="chevron-back" size={34} onPress={() => { if (claim) nav.back(); else setClaiming(null); }} />
          <Text style={{ fontSize: 19, fontWeight: '800', color: C.text, marginLeft: 12 }}>
            {ko ? '수료증 발급 · 이름 입력' : 'Claim Certificate'}
          </Text>
        </View>
        <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
          <Card style={{ padding: 16, marginBottom: 14 }}>
            <Text style={{ fontSize: 15.5, fontWeight: '800', color: C.text }}>
              🏆 {ko ? '수료증에 인쇄할 이름을 적어 주세요' : 'Enter the name to print on your certificate'}
            </Text>
            <Text style={{ fontSize: 13, color: C.sub, marginTop: 4, lineHeight: 19 }}>
              {ko ? '한글 이름, 영문 이름 등 원하시는 프린팅 이름으로 수료증을 만들어 드려요.' : 'Type your preferred Korean or English name exactly as you want it printed.'}
            </Text>
            <TextInput
              value={printName}
              onChangeText={setPrintName}
              placeholder={ko ? '예: 홍길동 또는 Gil-dong Hong' : 'e.g. Jane Kim'}
              maxLength={40}
              style={{ marginTop: 12, backgroundColor: '#FAF5F2', borderWidth: 1.5, borderColor: C.coral, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16, fontWeight: '700', color: C.text }}
            />
          </Card>

          <CertificateCard cert={draft} nl={nl} />

          <View style={{ marginTop: 16 }}>
            <CTA
              label={ko ? '이 이름으로 수료증 발급하기' : 'Issue Certificate'}
              icon="ribbon"
              disabled={!printName.trim()}
              onPress={() => issueCert(claiming, printName)}
            />
          </View>
        </ScrollView>
      </Screen>
    );
  }

  // 2. Single certificate viewer (with Print PDF, Download, Email, Edit Name)
  if (selected) {
    return (
      <Screen>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 8 }}>
          <RoundIcon name="chevron-back" size={34} onPress={() => setSelected(null)} />
          <Text style={{ fontSize: 19, fontWeight: '800', color: C.text, marginLeft: 12 }}>
            {ko ? '수료증 보기' : 'Certificate'}
          </Text>
        </View>
        <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
          <CertificateCard cert={selected} nl={nl} />
          <CertificateActions cert={selected} nl={nl} defaultEmail={defaultEmail} />
          {!isAdminView ? (
            <Pressable
              onPress={() => {
                setPrintName(selected.printName);
                setClaiming({
                  tl: selected.tl, track: selected.track, cefr: selected.cefr, levelKey: selected.levelKey,
                  levelTitleKo: selected.levelTitleKo, levelTitleEn: selected.levelTitleEn,
                  summaryKo: selected.summaryKo, summaryEn: selected.summaryEn, score: selected.score,
                });
                setSelected(null);
              }}
              style={{ alignItems: 'center', paddingVertical: 14 }}
            >
              <Text style={{ color: C.sub, fontWeight: '600', fontSize: 13.5 }}>
                ✏️ {ko ? '수료증 프린팅 이름 바꾸기' : 'Change printed name'}
              </Text>
            </Pressable>
          ) : null}
        </ScrollView>
      </Screen>
    );
  }

  // 3. Admin Certificate Management & Download dashboard
  if (isAdminView) {
    const q = search.trim().toLowerCase();
    const filtered = adminCerts.filter((c) => {
      if (langFilter !== 'all' && c.tl !== langFilter) return false;
      if (q && !c.printName.toLowerCase().includes(q) && !c.id.toLowerCase().includes(q) && !c.cefr.toLowerCase().includes(q)) return false;
      return true;
    });
    const quickLevel = CEFR_LEVELS[quickBand];
    const onAdminQuickCreate = () => {
      const spec: ClaimSpec = {
        tl: quickLang,
        track: quickTrack,
        cefr: quickLevel.cefr,
        levelKey: `${quickLang}:${quickTrack}:band-${quickBand}`,
        levelTitleKo: `${quickLevel.ko} (${quickLevel.cefr})`,
        levelTitleEn: quickLevel.en,
        summaryKo: quickLevel.summary.ko,
        summaryEn: quickLevel.summary.en,
        score: 100,
      };
      issueCert(spec, quickName);
    };

    return (
      <Screen>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 8 }}>
          <RoundIcon name="chevron-back" size={34} onPress={nav.back} />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={{ fontSize: 19, fontWeight: '800', color: C.text }}>
              🛡️ {ko ? '관리자 · 수료증 관리' : 'Admin · Certificates'}
            </Text>
            <Text style={{ fontSize: 12.5, color: C.sub }}>
              {ko ? '학습자 수료증 조회 · 다운로드 · 이메일 발송' : 'Inspect, download & email learner certificates'}
            </Text>
          </View>
        </View>
        <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
          {/* Quick issue / test download card */}
          <Card style={{ padding: 16, marginBottom: 16 }}>
            <Text style={{ fontSize: 15, fontWeight: '800', color: C.text }}>
              ✨ {ko ? '수료증 즉시 생성 / 다운로드 (관리자)' : 'Quick Issue & Download (Admin)'}
            </Text>
            <View style={{ flexDirection: 'row', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
              {(['ja', 'zh', 'id', 'tr', 'en'] as const).map((tl) => (
                <Pressable key={tl} onPress={() => setQuickLang(tl)} style={{ flex: 1, minWidth: 74, paddingVertical: 8, borderRadius: 10, alignItems: 'center', backgroundColor: quickLang === tl ? C.coral : '#FAF5F2', borderWidth: 1, borderColor: quickLang === tl ? C.coral : C.line }}>
                  <Text style={{ fontWeight: '700', fontSize: 12, color: quickLang === tl ? '#fff' : C.text }}>{tl === 'ja' ? '🇯🇵 일본어' : tl === 'zh' ? '🇨🇳 중국어' : tl === 'id' ? '🇮🇩 인니어' : tl === 'tr' ? '🇹🇷 터키어' : '🇬🇧 영어'}</Text>
                </Pressable>
              ))}
              {(['speak', 'exam'] as const).map((tr) => (
                <Pressable key={tr} onPress={() => setQuickTrack(tr)} style={{ flex: 1, minWidth: 74, paddingVertical: 8, borderRadius: 10, alignItems: 'center', backgroundColor: quickTrack === tr ? C.text : '#FAF5F2', borderWidth: 1, borderColor: quickTrack === tr ? C.text : C.line }}>
                  <Text style={{ fontWeight: '700', fontSize: 12.5, color: quickTrack === tr ? '#fff' : C.text }}>{tr === 'speak' ? (ko ? '일상회화' : 'General') : (ko ? '시험반' : 'Exam')}</Text>
                </Pressable>
              ))}
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }} contentContainerStyle={{ gap: 6 }}>
              {CEFR_LEVELS.map((lv) => (
                <Pressable key={lv.cefr} onPress={() => setQuickBand(lv.band)} style={{ paddingHorizontal: 11, paddingVertical: 6, borderRadius: 14, backgroundColor: quickBand === lv.band ? lv.color : lv.bg, borderWidth: 1, borderColor: lv.color }}>
                  <Text style={{ fontSize: 12, fontWeight: '700', color: quickBand === lv.band ? '#fff' : lv.color }}>{lv.cefr} · {lv.ko}</Text>
                </Pressable>
              ))}
            </ScrollView>
            <TextInput
              value={quickName}
              onChangeText={setQuickName}
              placeholder={ko ? '수료증에 들어갈 프린팅 이름' : 'Printing name on certificate'}
              style={{ marginTop: 10, backgroundColor: '#FAF5F2', borderWidth: 1, borderColor: C.line, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14.5, color: C.text }}
            />
            <Pressable onPress={onAdminQuickCreate} style={{ marginTop: 10, backgroundColor: C.coral, borderRadius: 12, paddingVertical: 11, alignItems: 'center' }}>
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14 }}>🏆 {ko ? '수료증 미리보기 · 다운로드' : 'Preview & Download'}</Text>
            </Pressable>
          </Card>

          {/* Filter & list of all learner certificates */}
          <View style={{ flexDirection: 'row', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
            {(['all', 'ja', 'zh', 'id', 'tr', 'en'] as const).map((f) => (
              <Pressable key={f} onPress={() => setLangFilter(f)} style={{ paddingHorizontal: 14, paddingVertical: 7, borderRadius: 16, backgroundColor: langFilter === f ? C.coral : '#fff', borderWidth: 1, borderColor: langFilter === f ? C.coral : C.line }}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: langFilter === f ? '#fff' : C.text }}>
                  {f === 'all' ? (ko ? '전체' : 'All') : f === 'ja' ? (ko ? '일본어' : 'Japanese') : f === 'zh' ? (ko ? '중국어' : 'Chinese') : f === 'id' ? (ko ? '인도네시아어' : 'Indonesian') : f === 'tr' ? (ko ? '튀르키예어' : 'Turkish') : ko ? '영어' : 'English'}
                </Text>
              </Pressable>
            ))}
          </View>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder={ko ? '이름, CEFR 레벨, 인증번호 검색...' : 'Search by name, CEFR, or ID...'}
            style={{ backgroundColor: '#fff', borderWidth: 1, borderColor: C.line, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 9, fontSize: 14, color: C.text, marginBottom: 12 }}
          />

          {loadingAdmin ? <ActivityIndicator color={C.coral} style={{ marginTop: 20 }} /> : null}
          {!loadingAdmin && filtered.length === 0 ? (
            <Card style={{ padding: 20, alignItems: 'center' }}>
              <Text style={{ color: C.sub, fontSize: 14 }}>{ko ? '발급된 수료증이 아직 없습니다.' : 'No certificates issued yet.'}</Text>
            </Card>
          ) : null}
          {filtered.map((cert) => (
            <Card key={cert.id} style={{ padding: 14, marginBottom: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: C.coralSoft, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                  <Text style={{ fontSize: 12, fontWeight: '800', color: C.coralText }}>{cert.cefr}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 15.5, fontWeight: '800', color: C.text }}>{cert.printName}</Text>
                  <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 1 }}>
                    {certLangName(cert.tl, nl)} · {cert.levelTitleKo} · {cert.issuedAt}
                  </Text>
                  <Text style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>{cert.id}</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
                <Pressable onPress={() => setSelected(cert)} style={{ flex: 1, backgroundColor: '#FAF5F2', borderRadius: 10, paddingVertical: 8, alignItems: 'center' }}>
                  <Text style={{ fontSize: 12.5, fontWeight: '700', color: C.text }}>{ko ? '보기' : 'View'}</Text>
                </Pressable>
                <Pressable onPress={() => printCertificate(cert)} style={{ flex: 1, backgroundColor: C.coralSoft, borderRadius: 10, paddingVertical: 8, alignItems: 'center' }}>
                  <Text style={{ fontSize: 12.5, fontWeight: '700', color: C.coralText }}>{ko ? 'PDF 인쇄' : 'Print PDF'}</Text>
                </Pressable>
                <Pressable onPress={() => downloadCertificate(cert)} style={{ flex: 1, backgroundColor: C.coral, borderRadius: 10, paddingVertical: 8, alignItems: 'center' }}>
                  <Text style={{ fontSize: 12.5, fontWeight: '700', color: '#fff' }}>{ko ? '다운로드' : 'Download'}</Text>
                </Pressable>
              </View>
            </Card>
          ))}
        </ScrollView>
      </Screen>
    );
  }

  // 4. Learner's own Certificates gallery + 7-level CEFR ladder
  const tl: TL = s.tl ?? 'ja';
  const track: 'speak' | 'exam' = s.goal === 'exam' ? 'exam' : 'speak';
  const cp = s.course[courseKey(tl, s.goal, s.exam)];
  const passedSet = new Set(cp?.testsPassed ?? []);

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 12, paddingBottom: 8 }}>
        <RoundIcon name="chevron-back" size={34} onPress={nav.back} />
        <Text style={{ fontSize: 19, fontWeight: '800', color: C.text, marginLeft: 12 }}>
          🏆 {ko ? '내 수료증' : 'My Certificates'}
        </Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 40 }}>
        {myCerts.length > 0 ? (
          <View style={{ marginBottom: 18 }}>
            <Text style={{ fontSize: 14, fontWeight: '800', color: C.coralText, marginBottom: 8 }}>
              {ko ? `발급된 수료증 (${myCerts.length}개)` : `Issued Certificates (${myCerts.length})`}
            </Text>
            {myCerts.map((cert) => (
              <Pressable key={cert.id} onPress={() => setSelected(cert)}>
                <Card style={{ padding: 14, marginBottom: 10, flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ width: 46, height: 46, borderRadius: 14, backgroundColor: '#FDF6E3', borderWidth: 1.5, borderColor: '#E3A93E', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                    <Text style={{ fontSize: 12, fontWeight: '800', color: '#9A6B16' }}>{cert.cefr}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 15.5, fontWeight: '800', color: C.text }}>{cert.printName}</Text>
                    <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 2 }}>{certLangName(cert.tl, nl)} · {cert.levelTitleKo} · {cert.issuedAt}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={C.coral} />
                </Card>
              </Pressable>
            ))}
          </View>
        ) : null}

        <Text style={{ fontSize: 14, fontWeight: '800', color: C.text, marginBottom: 8 }}>
          {certLangName(tl, nl)} · {ko ? '7단계 레벨 수료 로드맵 (Pre-A1 ~ C2)' : '7-Level CEFR Certificate Roadmap'}
        </Text>
        {CEFR_LEVELS.map((lv) => {
          const levelKey = `${tl}:${track}:band-${lv.band}`;
          const issued = myCerts.find((c) => c.levelKey === levelKey);
          const unlocked = auth.isAdmin || !!issued || passedSet.has(`band-${lv.band}`);
          return (
            <Card key={lv.cefr} style={{ padding: 14, marginBottom: 10, opacity: unlocked ? 1 : 0.7 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, backgroundColor: lv.bg, borderWidth: 1, borderColor: lv.color, marginRight: 10 }}>
                  <Text style={{ fontSize: 12, fontWeight: '800', color: lv.color }}>{lv.cefr}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 15, fontWeight: '800', color: C.text }}>{lv.ko} · {lv.en}</Text>
                  <Text style={{ fontSize: 12.5, color: C.sub, marginTop: 2 }}>{lv.summary[nl]}</Text>
                </View>
              </View>
              {unlocked ? (
                <Pressable
                  onPress={() => {
                    if (issued) setSelected(issued);
                    else {
                      setPrintName(displayName);
                      setClaiming({
                        tl, track, cefr: lv.cefr, levelKey,
                        levelTitleKo: `${lv.ko} (${lv.cefr})`, levelTitleEn: lv.en,
                        summaryKo: lv.summary.ko, summaryEn: lv.summary.en,
                      });
                    }
                  }}
                  style={{ marginTop: 10, backgroundColor: issued ? C.greenBg : C.coralSoft, borderRadius: 10, paddingVertical: 9, alignItems: 'center' }}
                >
                  <Text style={{ fontSize: 13, fontWeight: '700', color: issued ? C.green : C.coralText }}>
                    {issued ? (ko ? '✓ 발급 완료 · 수료증 보기 / 다운로드' : '✓ Issued · View / Download') : ko ? '🏆 이름 입력하고 수료증 발급받기' : '🏆 Enter Name & Claim Certificate'}
                  </Text>
                </Pressable>
              ) : (
                <Text style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>
                  🔒 {ko ? `${lv.ko}(${lv.cefr}) 단계 최종 시험을 통과하면 수료증이 열려요` : `Pass the ${lv.cefr} level test to unlock this certificate`}
                </Text>
              )}
            </Card>
          );
        })}
      </ScrollView>
    </Screen>
  );
}
