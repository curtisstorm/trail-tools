// Bot check for the Email this plan form (Firebase App Check with reCAPTCHA
// Enterprise). It runs in the background with no puzzle for people. The email
// function turns away requests without a valid token.

const CONFIG = {
  apiKey: 'AIzaSyA1WRZq5CPfmcXyacISNHZs5OdBF3esJSA',
  authDomain: 'trail-tools-6dcaa.firebaseapp.com',
  projectId: 'trail-tools-6dcaa',
  appId: '1:383102409007:web:1989f70974eb316925e9da'
};
const SITE_KEY = '6LebX0suAAAAANlsQ_DyjH0cHIwEPHV87k_oFkUf';
const LIVE_HOSTS = ['trail-tools-6dcaa.web.app', 'trail-tools-6dcaa.firebaseapp.com'];

let ready = null;

function start() {
  if (!ready) {
    ready = import('./vendor/firebase-appcheck-13.5.1.js').then((fb) => {
      const app = fb.initializeApp(CONFIG);
      const appCheck = fb.initializeAppCheck(app, { provider: new fb.ReCaptchaEnterpriseProvider(SITE_KEY), isTokenAutoRefreshEnabled: true });
      return { fb, appCheck };
    }).catch((e) => { ready = null; throw e; });
  }
  return ready;
}

// Starts the check early on the live site, so a token is ready by the time
// someone presses Email me the PDF.
export function warmUp() {
  if (LIVE_HOSTS.includes(location.hostname)) start().catch(() => {});
}

// Resolves to a token, or '' when one can't be had within the time limit.
export async function getAppCheckToken(ms = 8000) {
  if (!LIVE_HOSTS.includes(location.hostname)) return '';
  const timer = new Promise((resolve) => setTimeout(() => resolve(''), ms));
  const token = start().then(({ fb, appCheck }) => fb.getToken(appCheck, false)).then((r) => r.token).catch(() => '');
  return Promise.race([token, timer]);
}
