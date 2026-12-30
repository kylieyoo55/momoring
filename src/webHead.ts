// On the website, add the home-screen icon, web-app tags, and uniform CJK web fonts to <head> at runtime.
// - Excludes React Native Web atomic font classes (`r-fontFamily-*`) and inline `font-family` so Ionicons NEVER break.
// - Places proportional Latin (`Inter`) before Noto Sans SC/JP/KR so Pinyin tone marks (Tā hěn hǎo) space cleanly
//   while 100% of Simplified Chinese characters render uniformly in Noto Sans SC (no Malgun Gothic / SimSun mixing).
import { Platform } from 'react-native';

if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const add = (tag: string, attrs: Record<string, string>) => {
    const firstKey = Object.keys(attrs)[0];
    if (document.head.querySelector(`${tag}[${firstKey}="${attrs[firstKey]}"]`)) return;
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  };
  add('link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' });
  add('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
  add('meta', { name: 'apple-mobile-web-app-title', content: 'Momoring' });
  add('meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' });
  add('link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' });
  add('link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' });
  add('link', {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+SC:wght@400;500;600;700;800&family=Noto+Sans+JP:wght@400;500;600;700;800&family=Noto+Sans+KR:wght@400;500;600;700;800&display=swap',
  });

  if (!document.getElementById('momoring-cjk-fonts')) {
    const style = document.createElement('style');
    style.id = 'momoring-cjk-fonts';
    style.textContent = `
      html, body, button, input, textarea,
      [dir="auto"]:not([class*="r-fontFamily-"]):not([style*="font-family"]),
      [class*="css-text-"]:not([class*="r-fontFamily-"]):not([style*="font-family"]) {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'Noto Sans KR', sans-serif !important;
        -webkit-font-smoothing: antialiased;
        font-synthesis-weight: none;
      }
      html[data-lang="zh"], html[data-lang="zh"] body, html[data-lang="zh"] button, html[data-lang="zh"] input, html[data-lang="zh"] textarea,
      html[data-lang="zh"] [dir="auto"]:not([class*="r-fontFamily-"]):not([style*="font-family"]),
      html[data-lang="zh"] [class*="css-text-"]:not([class*="r-fontFamily-"]):not([style*="font-family"]) {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'Noto Sans KR', sans-serif !important;
      }
      html[data-lang="ja"], html[data-lang="ja"] body, html[data-lang="ja"] button, html[data-lang="ja"] input, html[data-lang="ja"] textarea,
      html[data-lang="ja"] [dir="auto"]:not([class*="r-fontFamily-"]):not([style*="font-family"]),
      html[data-lang="ja"] [class*="css-text-"]:not([class*="r-fontFamily-"]):not([style*="font-family"]) {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', 'Noto Sans KR', sans-serif !important;
      }
      html[data-lang="en"], html[data-lang="en"] body, html[data-lang="en"] button, html[data-lang="en"] input, html[data-lang="en"] textarea,
      html[data-lang="en"] [dir="auto"]:not([class*="r-fontFamily-"]):not([style*="font-family"]),
      html[data-lang="en"] [class*="css-text-"]:not([class*="r-fontFamily-"]):not([style*="font-family"]),
      html[data-lang="tr"], html[data-lang="tr"] body, html[data-lang="tr"] button, html[data-lang="tr"] input, html[data-lang="tr"] textarea,
      html[data-lang="tr"] [dir="auto"]:not([class*="r-fontFamily-"]):not([style*="font-family"]),
      html[data-lang="tr"] [class*="css-text-"]:not([class*="r-fontFamily-"]):not([style*="font-family"]),
      html[data-lang="id"], html[data-lang="id"] body, html[data-lang="id"] button, html[data-lang="id"] input, html[data-lang="id"] textarea,
      html[data-lang="id"] [dir="auto"]:not([class*="r-fontFamily-"]):not([style*="font-family"]),
      html[data-lang="id"] [class*="css-text-"]:not([class*="r-fontFamily-"]):not([style*="font-family"]) {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans KR', 'Noto Sans SC', sans-serif !important;
      }
    `;
    document.head.appendChild(style);
  }
}
