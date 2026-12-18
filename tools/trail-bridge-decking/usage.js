// Anonymous usage log for the calculator.
// Each record holds the inputs, the results, a random code for this page load,
// a bridge number within the visit, a broad device type and whether the page is
// embedded in another site. No names, emails, IP addresses or cookies.
// Records go to the Trail Tools Firestore database, whose rules only allow
// adding records in this shape (see the private trail-tools-server repo).

const PROJECT = 'trail-tools-6dcaa';
const ENDPOINT = 'https://firestore.googleapis.com/v1/projects/' + PROJECT + '/databases/(default)/documents:commit';
const TOOL = 'trail-bridge-decking';
const UPDATE_DELAY_MS = 3000;

// Only the live site logs. Local copies and PR previews (hosts with "--") do not.
function liveSite() {
  const h = location.hostname;
  return (h === PROJECT + '.web.app' || h === PROJECT + '.firebaseapp.com') && !/[?&](nolog|print)=1\b/.test(location.search);
}

function randomCode() {
  const a = new Uint8Array(12);
  crypto.getRandomValues(a);
  return Array.from(a, (b) => b.toString(16).padStart(2, '0')).join('');
}

function deviceType() {
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (!coarse) return 'desktop';
  return Math.min(screen.width, screen.height) < 600 ? 'phone' : 'tablet';
}

function embedded() {
  try { return window.self !== window.top; } catch (e) { return true; }
}

// Converts a plain value to Firestore's REST format. Null and undefined are skipped.
function toValue(v) {
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (typeof v === 'string') return { stringValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.filter((x) => x != null).map(toValue) } };
  if (v && typeof v === 'object') return { mapValue: { fields: toFields(v) } };
  return null;
}

function toFields(obj) {
  const out = {};
  for (const k of Object.keys(obj)) {
    if (obj[k] == null) continue;
    out[k] = toValue(obj[k]);
  }
  return out;
}

export function createUsageLog() {
  const visit = randomCode();
  const device = deviceType();
  const inFrame = embedded();
  const on = liveSite();
  let bridge = 0;
  let lastDims = null;
  let newBridge = true;
  let lastSent = '';
  let timer = null;

  function send(event, snap) {
    if (!snap) return;
    const dims = snap.inputs.lengthIn + 'x' + snap.inputs.widthIn;
    if (newBridge || dims !== lastDims) { bridge += 1; newBridge = false; lastDims = dims; }
    lastSent = JSON.stringify(snap);
    if (!on) return;
    const record = { tool: TOOL, event, visit, bridge, device, embedded: inFrame, inputs: snap.inputs, results: snap.results };
    const body = {
      writes: [{
        update: { name: 'projects/' + PROJECT + '/databases/(default)/documents/usage/' + randomCode(), fields: toFields(record) },
        updateTransforms: [{ fieldPath: 'at', setToServerValue: 'REQUEST_TIME' }],
        currentDocument: { exists: false }
      }]
    };
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true })
      .catch(() => {});
  }

  return {
    // The Calculate button was pressed with valid inputs.
    calculate(snap) {
      clearTimeout(timer);
      send('calculate', snap);
    },
    // Called after every render while results show. Logs an "update" once the
    // inputs or results have changed and the person has paused for a few seconds.
    changed(snap) {
      if (!snap || JSON.stringify(snap) === lastSent) { clearTimeout(timer); return; }
      clearTimeout(timer);
      timer = setTimeout(() => send('update', snap), UPDATE_DELAY_MS);
    },
    // A plan was emailed ("pdf") or the person asked to join the list ("signup").
    event(name, snap) {
      send(name, snap);
    },
    // Reset was pressed: the next calculation is a new bridge.
    reset() {
      clearTimeout(timer);
      newBridge = true;
    }
  };
}
