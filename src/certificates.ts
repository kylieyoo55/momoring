// CEFR 7-level curriculum metadata + official Momoring Certificate generator,
// printable A4 HTML/PDF export, and email sender (shared across Japanese & Chinese).
import { Linking, Platform, Share } from 'react-native';
import type { G, NL, TL } from './content';

export type CEFRCode = 'Pre-A1' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type CEFRLevel = {
  band: number; // 0..6
  cefr: CEFRCode;
  en: string;
  ko: string;
  summary: G;
  color: string;
  bg: string;
};

/** Exact 7-level CEFR ladder used across General Japanese (150 ch) and General Chinese (104 ch). */
export const CEFR_LEVELS: CEFRLevel[] = [
  {
    band: 0,
    cefr: 'Pre-A1',
    en: 'Starter / Absolute Beginner',
    ko: '완전 입문',
    summary: { ko: '문자·발음, 단어 몇 개 수준', en: 'Letters, sounds & first words' },
    color: '#D96B52',
    bg: '#FFF0EB',
  },
  {
    band: 1,
    cefr: 'A1',
    en: 'Beginner / Elementary',
    ko: '초급',
    summary: { ko: '아주 간단한 인사, 기본 표현', en: 'Simple greetings & basic phrases' },
    color: '#D47B2B',
    bg: '#FFF4E5',
  },
  {
    band: 2,
    cefr: 'A2',
    en: 'Pre-Intermediate',
    ko: '초중급',
    summary: { ko: '일상·여행 등 익숙한 주제 짧은 대화', en: 'Short everyday & travel dialogues' },
    color: '#2F8F63',
    bg: '#EAF8F0',
  },
  {
    band: 3,
    cefr: 'B1',
    en: 'Intermediate',
    ko: '중급',
    summary: { ko: '익숙한 상황에서 자연스러운 의사소통', en: 'Natural communication in familiar settings' },
    color: '#2B78B8',
    bg: '#EBF4FC',
  },
  {
    band: 4,
    cefr: 'B2',
    en: 'Upper-Intermediate',
    ko: '중상급',
    summary: { ko: '다양한 주제 토론, 업무·유학 활용 가능', en: 'Discussions, work & study abroad' },
    color: '#6C54C7',
    bg: '#F2EEFD',
  },
  {
    band: 5,
    cefr: 'C1',
    en: 'Advanced',
    ko: '고급',
    summary: { ko: '유창하고 정확한 표현, 복잡한 글·발표', en: 'Fluent accuracy, complex texts & talks' },
    color: '#B5478E',
    bg: '#FCEEF7',
  },
  {
    band: 6,
    cefr: 'C2',
    en: 'Proficient / Mastery',
    ko: '최고급 (숙달)',
    summary: { ko: '원어민급 뉘앙스·전문 분야 완벽 이해', en: 'Native-like nuance & specialist mastery' },
    color: '#9A6B16',
    bg: '#FDF6E3',
  },
];

export const cefrByBand = (band: number): CEFRLevel => CEFR_LEVELS[Math.max(0, Math.min(band, CEFR_LEVELS.length - 1))];

/** Map exam levels (JLPT N5–N1, HSK 1–7~9, UKBI 1–7, OPI 1–7, FLEX 1–7, TYS 1–7, TOEIC L&R/S&W 1–7) to their corresponding CEFR stage. */
export function cefrForExamLabel(label: string): CEFRLevel {
  if (/UKBI 1|OPI 1|Novice Low|FLEX 1|TYS 1|TOEIC (L&R|S&W) 1|Pre-A1/i.test(label)) return CEFR_LEVELS[0]; // Pre-A1
  if (/N5|HSK 1|UKBI 2|OPI 2|Novice Mid|FLEX 2|TYS 2|TOEIC (L&R|S&W) 2|\bA1\b/i.test(label)) return CEFR_LEVELS[1]; // A1
  if (/N4|HSK 2|HSK 3|UKBI 3|OPI 3|Novice High|FLEX 3|TYS 3|TOEIC (L&R|S&W) 3|\bA2\b/i.test(label)) return CEFR_LEVELS[2]; // A2
  if (/N3|HSK 4|UKBI 4|OPI 4|Intermediate(?! High)|FLEX 4|TYS 4|TOEIC (L&R|S&W) 4|\bB1\b/i.test(label)) return CEFR_LEVELS[3]; // B1
  if (/N2|HSK 5|UKBI 5|OPI 5|Intermediate High|FLEX 5|TYS 5|TOEIC (L&R|S&W) 5|\bB2\b/i.test(label)) return CEFR_LEVELS[4]; // B2
  if (/HSK 6|UKBI 6|OPI 6|Advanced|FLEX 6|TYS 6|TOEIC (L&R|S&W) 6|\bC1\b/i.test(label)) return CEFR_LEVELS[5]; // C1
  if (/N1|HSK 7|UKBI 7|OPI 7|Superior|FLEX 7|TYS 7|TOEIC (L&R|S&W) 7|\bC2\b/i.test(label)) return CEFR_LEVELS[6]; // C2
  return CEFR_LEVELS[0];
}

export type Certificate = {
  id: string;
  tl: TL;
  track: 'speak' | 'exam';
  cefr: CEFRCode;
  levelKey: string; // e.g. "ja:speak:band-0" or "ja:exam:JLPT N5"
  levelTitleKo: string;
  levelTitleEn: string;
  summaryKo: string;
  summaryEn: string;
  printName: string;
  issuedAt: string; // YYYY-MM-DD
  email?: string;
  score?: number;
};

export type ClaimSpec = {
  tl: TL;
  track: 'speak' | 'exam';
  cefr: CEFRCode;
  levelKey: string;
  levelTitleKo: string;
  levelTitleEn: string;
  summaryKo: string;
  summaryEn: string;
  score?: number;
};

const LANG_NAME: Record<TL, G> = {
  ja: { ko: '일본어', en: 'Japanese' },
  zh: { ko: '중국어', en: 'Chinese' },
  en: { ko: '영어', en: 'English' },
  id: { ko: '인도네시아어', en: 'Indonesian' },
  tr: { ko: '튀르키예어', en: 'Turkish' },
};

export const certLangName = (tl: TL, nl: NL) => LANG_NAME[tl]?.[nl] ?? tl.toUpperCase();

export function makeCertificateId(tl: TL, cefr: CEFRCode, issuedAt: string): string {
  const datePart = issuedAt.replace(/-/g, '');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `MM-${tl.toUpperCase()}-${cefr.replace('-', '')}-${datePart}-${rand}`;
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Build a standalone A4 landscape printable HTML diploma for PDF print, file download, or email. */
export function buildCertificateHtml(cert: Certificate): string {
  const langKo = LANG_NAME[cert.tl]?.ko ?? cert.tl;
  const langEn = LANG_NAME[cert.tl]?.en ?? cert.tl;
  const trackLabel = cert.track === 'exam'
    ? (cert.tl === 'ja' ? 'JLPT Exam Prep'
      : cert.tl === 'id' ? (/OPI/i.test(cert.levelKey + cert.levelTitleEn) ? 'OPI Exam Prep' : 'UKBI Exam Prep')
      : cert.tl === 'tr' ? (/TYS/i.test(cert.levelKey + cert.levelTitleEn) ? 'TYS Exam Prep' : 'FLEX Exam Prep')
      : 'HSK Exam Prep')
    : 'General Course';
  const scoreLine = cert.score !== undefined ? `<div class="meta-item"><span>SCORE</span><strong>${cert.score}%</strong></div>` : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Momoring Certificate - ${esc(cert.printName)} (${esc(cert.cefr)})</title>
<style>
  @page { size: A4 landscape; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; padding: 24px; background: #F7EFEA; font-family: "Georgia", "Noto Serif KR", "Yu Mincho", serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; color: #2D2422; }
  .cert { width: 1000px; max-width: 100%; aspect-ratio: 1.414 / 1; background: linear-gradient(135deg, #FFFDF9 0%, #FFF7F0 100%); border: 12px solid #F27D6D; padding: 18px; position: relative; box-shadow: 0 20px 60px rgba(80,35,25,0.14); }
  .inner { width: 100%; height: 100%; border: 2px solid #D8A657; padding: 36px 52px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center; position: relative; }
  .brand { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-size: 13px; font-weight: 800; letter-spacing: 4px; color: #E26252; text-transform: uppercase; }
  h1 { margin: 8px 0 4px; font-size: 38px; letter-spacing: 3px; color: #2D2422; font-weight: 700; }
  .sub { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-size: 14px; color: #7C6E69; letter-spacing: 1px; }
  .name-block { margin: 14px 0; }
  .presented { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-size: 13px; color: #8C7C76; margin-bottom: 10px; letter-spacing: 1.5px; text-transform: uppercase; }
  .name { font-size: 46px; font-weight: 700; color: #1E1715; border-bottom: 2px solid #D8A657; display: inline-block; padding: 0 32px 6px; min-width: 340px; }
  .level-pill { display: inline-block; margin-top: 14px; padding: 8px 22px; border-radius: 999px; background: #FFF0EB; border: 1.5px solid #F27D6D; color: #C94A3B; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-size: 16px; font-weight: 800; }
  .desc { max-width: 680px; margin: 12px auto 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; font-size: 15px; line-height: 1.6; color: #544743; }
  .footer { width: 100%; display: flex; align-items: flex-end; justify-content: space-between; margin-top: 18px; padding-top: 16px; border-top: 1px solid #EADAD2; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
  .meta-item { text-align: left; }
  .meta-item span { display: block; font-size: 10.5px; letter-spacing: 1.5px; color: #9C8B84; font-weight: 700; }
  .meta-item strong { display: block; font-size: 14px; color: #2D2422; margin-top: 3px; }
  .seal { width: 88px; height: 88px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #F8D485, #D49A34); border: 4px double #FFF8E7; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #fff; font-weight: 800; font-size: 11px; letter-spacing: 1px; box-shadow: 0 4px 12px rgba(180,120,30,0.28); }
  .seal b { font-size: 17px; letter-spacing: 0.5px; }
  @media print { body { padding: 0; background: #fff; } .cert { box-shadow: none; width: 100%; height: 100vh; } }
</style>
</head>
<body>
  <div class="cert">
    <div class="inner">
      <div>
        <div class="brand">MOMORING LANGUAGE ACADEMY</div>
        <h1>CERTIFICATE OF COMPLETION</h1>
        <div class="sub">수료증 · ${esc(langKo)} (${esc(langEn)}) · ${esc(trackLabel)}</div>
      </div>
      <div class="name-block">
        <div class="presented">THIS CERTIFIES THAT / 아래 학습자는 본 과정을 성실히 수료하였음을 증명합니다</div>
        <div class="name">${esc(cert.printName)}</div>
        <div><span class="level-pill">CEFR ${esc(cert.cefr)} · ${esc(cert.levelTitleKo)} (${esc(cert.levelTitleEn)})</span></div>
        <p class="desc">${esc(cert.summaryKo)}<br />${esc(cert.summaryEn)}</p>
      </div>
      <div class="footer">
        <div class="meta-item"><span>ISSUE DATE</span><strong>${esc(cert.issuedAt)}</strong></div>
        ${scoreLine}
        <div class="seal"><span>VERIFIED</span><b>${esc(cert.cefr)}</b><span>MOMORING</span></div>
        <div class="meta-item" style="text-align:right"><span>CERTIFICATE ID</span><strong>${esc(cert.id)}</strong></div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

/** Download the certificate as a printable HTML diploma file (web) or share on native. */
export async function downloadCertificate(cert: Certificate): Promise<boolean> {
  const html = buildCertificateHtml(cert);
  const safeName = cert.printName.replace(/[^\p{L}\p{N}_-]+/gu, '_').slice(0, 30) || 'learner';
  const filename = `Momoring_Certificate_${cert.tl.toUpperCase()}_${cert.cefr}_${safeName}.html`;
  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  }
  await Share.share({
    title: `Momoring Certificate - ${cert.printName}`,
    message: `Momoring Certificate of Completion\nName: ${cert.printName}\nLevel: CEFR ${cert.cefr} · ${cert.levelTitleKo} (${cert.levelTitleEn})\nDate: ${cert.issuedAt}\nID: ${cert.id}`,
  });
  return true;
}

/** Open print dialog (Save as PDF) on web, or share on native. */
export async function printCertificate(cert: Certificate): Promise<boolean> {
  const html = buildCertificateHtml(cert);
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    const win = window.open('', '_blank', 'width=1080,height=780');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
      win.focus();
      setTimeout(() => win.print(), 350);
      return true;
    }
    return downloadCertificate(cert);
  }
  return downloadCertificate(cert);
}

/**
 * Send certificate via /api/send-certificate (Vercel serverless function with Resend/SMTP),
 * falling back gracefully to mailto: pre-filled email if running offline/localhost without API.
 */
export async function sendCertificateEmail(
  cert: Certificate,
  recipientEmail: string,
): Promise<{ ok: boolean; via: 'api' | 'mailto'; message?: string }> {
  const html = buildCertificateHtml(cert);
  try {
    if (Platform.OS === 'web' && typeof fetch !== 'undefined') {
      const res = await fetch('/api/send-certificate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: recipientEmail, cert, html }),
      });
      if (res.ok) {
        const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
        if (data.ok) return { ok: true, via: 'api', message: data.message };
      }
    }
  } catch {
    // Fall back to mailto on localhost / offline
  }
  const subject = encodeURIComponent(`[Momoring] ${cert.levelTitleKo} (${cert.cefr}) 수료증 - ${cert.printName}`);
  const body = encodeURIComponent(
    `Momoring Certificate of Completion (수료증)\n\n` +
      `이름 (Name): ${cert.printName}\n` +
      `과정 (Course): ${LANG_NAME[cert.tl]?.ko ?? cert.tl} (${cert.track === 'exam' ? '시험반' : '일상회화'})\n` +
      `레벨 (Level): CEFR ${cert.cefr} · ${cert.levelTitleKo} (${cert.levelTitleEn})\n` +
      `수준 요약: ${cert.summaryKo}\n` +
      `발급일 (Issued): ${cert.issuedAt}\n` +
      `인증번호 (ID): ${cert.id}\n`,
  );
  await Linking.openURL(`mailto:${encodeURIComponent(recipientEmail)}?subject=${subject}&body=${body}`);
  return { ok: true, via: 'mailto' };
}
