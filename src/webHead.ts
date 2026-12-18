// On the website, add the home-screen icon and web-app tags to <head> at runtime, so
// Safari's "Add to Home Screen" (bookmark) uses the Momoring logo instead of a plain page thumbnail.
import { Platform } from 'react-native';

if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const add = (tag: string, attrs: Record<string, string>) => {
    if (document.head.querySelector(`${tag}[${Object.keys(attrs)[0]}="${attrs[Object.keys(attrs)[0]]}"]`)) return;
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  };
  add('link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' });
  add('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
  add('meta', { name: 'apple-mobile-web-app-title', content: 'Momoring' });
  add('meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' });
}
