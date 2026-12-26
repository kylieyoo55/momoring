// Vercel Serverless OAuth bridge for Momoring native APK/mobile Google Sign-In.
// 1. GET /api/mobile-auth?redirect=momoring://auth -> redirects to Google OAuth (response_type=id_token).
// 2. Google redirects back to /api/mobile-auth#id_token=...&state=momoring://auth -> bounces straight into the app.
import crypto from 'crypto';

const DEFAULT_CLIENT_ID =
  '845986463320-o39720bs1plcu9cqabvb9nfsmrvc1fss.apps.googleusercontent.com';

const ALLOWED_SCHEMES = ['momoring://', 'exp://'];

function isAllowedRedirect(url) {
  return typeof url === 'string' && ALLOWED_SCHEMES.some((s) => url.startsWith(s));
}

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  const host = req.headers['x-forwarded-host'] || req.headers.host || 'momoring.vercel.app';
  const proto = String(req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
  const selfUrl = `${proto}://${host}/api/mobile-auth`;
  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID || DEFAULT_CLIENT_ID;

  const redirect = req.query?.redirect;
  if (typeof redirect === 'string' && redirect.length > 0) {
    if (!isAllowedRedirect(redirect)) {
      res.status(400).json({ error: 'Invalid redirect scheme. Expected momoring:// or exp://.' });
      return;
    }
    const nonce = crypto.randomBytes(16).toString('hex');
    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: selfUrl,
      response_type: 'id_token',
      scope: 'openid email profile',
      nonce,
      prompt: 'select_account',
      state: redirect,
    });
    const googleUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
    res.writeHead(302, { Location: googleUrl });
    res.end();
    return;
  }

  // OAuth callback page: reads #id_token (or ?error) in the browser and deep-links back to Momoring.
  const html = `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Momoring 로그인 완료 중…</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #FFF5F5;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #322624;
      padding: 24px;
      text-align: center;
    }
    .card {
      background: #fff;
      border: 1.5px solid #F3DFE0;
      border-radius: 24px;
      padding: 28px 24px;
      max-width: 360px;
      width: 100%;
      box-shadow: 0 10px 30px rgba(229, 154, 163, 0.18);
    }
    h1 { font-size: 20px; margin: 0 0 8px; }
    p { font-size: 14px; color: #7B6966; line-height: 1.5; margin: 0 0 20px; word-break: break-word; }
    a.btn {
      display: inline-block;
      background: #FF6B7B;
      color: #fff;
      text-decoration: none;
      font-weight: 700;
      font-size: 15px;
      padding: 14px 22px;
      border-radius: 14px;
    }
    .err { color: #C63B51; }
  </style>
</head>
<body>
  <div class="card">
    <h1 id="title">Momoring 앱으로 돌아가는 중…</h1>
    <p id="desc">잠시만 기다려 주세요. 자동으로 열리지 않으면 아래 버튼을 눌러 주세요.</p>
    <a id="back" class="btn" href="momoring://auth">Momoring 앱으로 돌아가기</a>
  </div>
  <script>
    (function () {
      var hash = new URLSearchParams(window.location.hash.replace(/^#/, ''));
      var query = new URLSearchParams(window.location.search.replace(/^\\?/, ''));
      var get = function (k) { return hash.get(k) || query.get(k) || ''; };

      var state = get('state');
      var target = (state.indexOf('momoring://') === 0 || state.indexOf('exp://') === 0)
        ? state
        : 'momoring://auth';

      var idToken = get('id_token');
      var accessToken = get('access_token');
      var error = get('error');
      var errorDesc = get('error_description');

      var out = new URLSearchParams();
      if (idToken) out.set('id_token', idToken);
      if (accessToken) out.set('access_token', accessToken);
      if (error) out.set('error', error);
      if (errorDesc) out.set('error_description', errorDesc);

      var backEl = document.getElementById('back');
      var titleEl = document.getElementById('title');
      var descEl = document.getElementById('desc');

      if (!idToken && !error) {
        titleEl.textContent = '로그인 정보를 받지 못했어요';
        descEl.textContent = 'Google 인증 응답에 id_token이 없습니다. 앱으로 돌아가 다시 시도해 주세요.';
        descEl.className = 'err';
        backEl.href = target + '#error=missing_id_token';
        return;
      }

      if (error) {
        titleEl.textContent = '로그인에 실패했어요';
        descEl.textContent = errorDesc || error;
        descEl.className = 'err';
      }

      var dest = target + '#' + out.toString();
      backEl.href = dest;
      window.location.replace(dest);
    })();
  </script>
</body>
</html>`;

  res.status(200).setHeader('Content-Type', 'text/html; charset=utf-8').send(html);
}
