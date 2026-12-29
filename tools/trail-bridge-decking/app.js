// Trail Bridge Decking Calculator: inputs, calculations and drawing values.
import { DCLogic, mount } from './template.js';
import { createUsageLog } from './usage.js';
import { warmUp, getAppCheckToken } from './appcheck.js';
import { hasLinkOrCode } from './textcheck.js';

const usageLog = createUsageLog();

// Scrolls an element into view. Inside a host page that sizes the iframe to
// fit, the host page scrolls instead (see assets/js/trail.js).
function scrollToEl(el, block) {
  var y = el.getBoundingClientRect().top + window.pageYOffset;
  if (window.TrailTools && window.TrailTools.scrollToY(y, { block: block, height: el.offsetHeight })) return;
  el.scrollIntoView({ behavior: 'smooth', block: block });
}


// Email: the sendPlan function in the private trail-tools-server repo sends the plan.
const EMAIL_ENABLED = true;
const SEND_URL = 'https://us-central1-trail-tools-6dcaa.cloudfunctions.net/sendPlan';
const SEND_ERRORS = {
  'bad-email': 'That email address did not work. Check it and try again.',
  'bad-name': 'The project name can\'t include links, email addresses or code. Change it and try again.',
  'bad-length': 'The bridge length can be up to 100\'. Change the length and try again.',
  'recipient-limit': 'This address has reached today\'s limit of 5 plans. Try again tomorrow.',
  'connection-limit': 'Your internet connection has reached today\'s limit of 10 plans. Try again tomorrow.',
  'bot-check': 'The plan could not be sent. Reload the page and try again. If it keeps failing, turn off any ad blocker for this page.',
  busy: 'The email service is busy. Try again in an hour.',
  'daily-full': 'Too many plans have been sent today. Try again tomorrow.',
  'monthly-full': 'Plan emails have reached this month\'s limit. Try again next month.'
};
const SEND_FAILED = 'The plan could not be sent. Try again in a few minutes.';

class Calculator extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { lumberHelp: false, mode: 'store', lenFt: '', lenIn: '', widFt: '', widIn: '', use: '', size: '2x6', opt: 'gap', wet: false, stocks: [8, 10, 12, 16], custom: false, units: 'ftin', tried: false, calcs: 0, shown: false, wetAuto: false, adaEx: false, ada60: false, showStr: true, rot: false, thick: 0, zoomOpen: false, zoom: 1, projName: '', email: '', optIn: false, agree: false, sent: '', emailTried: false };
    // expanded drawing: drag to move, wheel or pinch to zoom
    var self0 = this;
    this._ptrs = {}; this._drag = null; this._pinch = null; this._pending = null; this._scs = {};
    Object.defineProperty(this, '_sc', { configurable: true, get: function () { return self0._scs[self0.state.zoomOpen || 'plan'] || null; } });
    this._onWheel = function (e) { if (!self0.state.zoomOpen || !self0._sc || !self0._sc.contains(e.target) || e._dcZoomed) return; e._dcZoomed = true; e.preventDefault(); e.stopPropagation(); var dy = e.deltaY * (e.deltaMode === 1 ? 33 : 1); self0.zoomAt(e.clientX, e.clientY, Math.exp(-dy * 0.0015)); };
    this._onKey = function (e) { if (e.key === 'Escape' && self0.state.zoomOpen) self0.setState({ zoomOpen: false, zoom: 1 }); };
    this.mkScrollRef = function (key) {
      return function (el) {
        var old = self0._scs[key]; if (old === el) return;
        if (old) old.removeEventListener('wheel', self0._onWheel);
        self0._scs[key] = el;
        if (el) el.addEventListener('wheel', self0._onWheel, { passive: false });
      };
    };
    this._refs = { plan: this.mkScrollRef('plan'), side: this.mkScrollRef('side') };
    this.zPointerDown = function (e) {
      if (!self0.state.zoomOpen || !self0._sc) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target && e.target.closest && e.target.closest('button')) return;
      try { self0._sc.setPointerCapture(e.pointerId); } catch (er) {}
      self0._ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      self0.restartGesture();
    };
    this.zPointerMove = function (e) {
      var pt = self0._ptrs[e.pointerId], el = self0._sc;
      if (!pt || !el) return;
      pt.x = e.clientX; pt.y = e.clientY;
      var ids = Object.keys(self0._ptrs);
      if (ids.length >= 2 && self0._pinch) {
        var a = self0._ptrs[ids[0]], b = self0._ptrs[ids[1]], dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        var target = self0._pinch.z * dist / self0._pinch.d;
        self0.zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, target / (self0.state.zoom || 1));
      } else if (self0._drag) {
        el.scrollLeft = self0._drag.sl - (e.clientX - self0._drag.x);
        el.scrollTop = self0._drag.st - (e.clientY - self0._drag.y);
      }
    };
    this.zPointerUp = function (e) { delete self0._ptrs[e.pointerId]; self0.restartGesture(); };
  }
  componentDidMount() { window.addEventListener('keydown', this._onKey); window.addEventListener('wheel', this._onWheel, { passive: false, capture: true }); }
  componentWillUnmount() { window.removeEventListener('keydown', this._onKey); window.removeEventListener('wheel', this._onWheel, { capture: true }); if (this._sc) this._sc.removeEventListener('wheel', this._onWheel); }
  componentDidUpdate() {
    if (this.state.shown) usageLog.changed(this._usage);
    if (this._pending && this._sc) { this._sc.scrollLeft = this._pending.left; this._sc.scrollTop = this._pending.top; this._pending = null; }
  }
  restartGesture() {
    var ids = Object.keys(this._ptrs), el = this._sc;
    this._drag = null; this._pinch = null;
    if (!el) return;
    if (ids.length === 1) { var p = this._ptrs[ids[0]]; this._drag = { x: p.x, y: p.y, sl: el.scrollLeft, st: el.scrollTop }; }
    else if (ids.length >= 2) { var a = this._ptrs[ids[0]], b = this._ptrs[ids[1]]; this._pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, z: this.state.zoom || 1 }; }
  }
  // zoom by factor f, keeping the point under (cx, cy) in place
  zoomAt(cx, cy, f) {
    var el = this._sc; if (!el) return;
    var r = el.getBoundingClientRect(), px = cx - r.left, py = cy - r.top;
    var z1 = this.state.zoom || 1, z2 = Math.min(6, Math.max(1, Math.round(z1 * f * 400) / 400));
    if (Math.abs(z2 - z1) < 1e-4) return;
    var k = z2 / z1;
    this._pending = { left: (el.scrollLeft + px) * k - px, top: (el.scrollTop + py) * k - py };
    this.setState({ zoom: z2 });
  }
  zoomStep(dir, cx, cy) { var el = this._sc; if (!el) return; var z1 = this.state.zoom || 1, z2 = Math.min(6, Math.max(1, Math.round(z1 * 4 + dir) / 4)); if (z2 === z1) return; if (cx === undefined) { var r = el.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; } this.zoomAt(cx, cy, z2 / z1); }
  zoomCenter(f) { var el = this._sc; if (!el) return; var r = el.getBoundingClientRect(); this.zoomAt(r.left + r.width / 2, r.top + r.height / 2, f); }
  frac(x) {
    var neg = x < 0; x = Math.abs(x);
    var s = Math.round(x * 16), w = Math.floor(s / 16), n = s % 16, d = 16;
    while (n && n % 2 === 0) { n /= 2; d /= 2; }
    var t = n ? (w ? w + '-' + n + '/' + d : n + '/' + d) : String(w);
    return (neg ? '-' : '') + t + '"';
  }
  ftin(x) {
    var ft = Math.floor(x / 12), r = x - ft * 12;
    return (ft ? ft + "' " : '') + this.frac(r).replace(/"$/, '"') + ' (' + this.frac(x) + ')';
  }
  renderVals() {
    var S = this.state, self = this;
    var STORE = [
      { name: '2x4', t: 1.5, w: 3.5, note: 'Curves and tight MTB features; more cuts' },
      { name: '2x6', t: 1.5, w: 5.5, note: 'Best balance of strength, cost, stability' },
      { name: '2x8', t: 1.5, w: 7.25, note: 'Fast volunteer builds; may cup over creeks' },
      { name: '2x10', t: 1.5, w: 9.25, note: 'Avoid for cross-decking (cups, splits)', avoid: true },
      { name: '2x12', t: 1.5, w: 11.25, note: 'Avoid for cross-decking (cups, splits)', avoid: true }
    ];
    var MILL = [
      { name: '2x4', t: 2, w: 4, note: 'Curves and tight MTB features' },
      { name: '2x6', t: 2, w: 6, note: 'Best balance for multi-use and MTB' },
      { name: '2x8', t: 2, w: 8, note: 'Fewer cuts; may cup over damp creeks' },
      { name: '2x10', t: 2, w: 10, note: 'Stiff, fewer cuts; gap for shrinkage if green, 3 fasteners per stringer' },
      { name: '2x12', t: 2, w: 12, note: 'Avoid for cross-decking', avoid: true },
      { name: '3x6', t: 3, w: 6, note: 'Heavy foot and bike traffic; long service life' },
      { name: '3x8', t: 3, w: 8, note: 'Heavy-duty; wider stringer spacing' },
      { name: '3x10', t: 3, w: 10, note: 'USFS standard plank size; 3 fasteners per stringer' },
      { name: '3x12', t: 3, w: 12, note: 'Avoid for cross-decking', avoid: true }
    ];
    var USES = [
      { id: 'multi', label: 'Standard multi-use', min: 0.5, max: 0.75, note: 'Sheds water and debris while safe for broad public use.' },
      { id: 'ada', label: 'ADA / ABA accessible', min: 0.25, max: 0.5, note: '1/2" is the most allowed, so casters and canes do not catch.' },
      { id: 'mtb', label: 'MTB-focused / backcountry', min: 1, max: 1.5, note: 'Better traction and mud clearing; can catch poles and paws.' },
      { id: 'amtb', label: 'Adaptive MTB (aMTB)', min: 0.5, max: 1, note: 'For hand cycles and other adaptive bikes, which can be up to 38" wide.' },
      { id: 'debris', label: 'Wet, heavy debris, natural surface', min: 0.75, max: 1, note: 'More airflow and runoff. Not for ADA routes.' }
    ];
    var sizes = S.mode === 'store' ? STORE : MILL.filter(function (z) { return z.t === (S.thick || 2); });
    var hasUse = !!S.use, showErr = !hasUse && !!S.tried;
    var use = USES.filter(function (u) { return u.id === S.use; })[0] || USES[0];
    var adaEx = use.id === 'ada' && !!S.adaEx, adaMax = adaEx ? 0.75 : 0.5;
    if (adaEx) use = { id: 'ada', label: use.label, min: use.min, max: 0.75, note: 'Using the FSTAG 7.4.7 exception, so up to 3/4" is allowed.' };
    var wet = !!S.wet;
    var shrink = wet ? 0.1875 : 0;
    var lo = Math.max(0.125, use.min - shrink), hi = use.max - shrink, target = (lo + hi) / 2;
    var L = Math.max(12, (+S.lenFt || 0) * 12 + (+S.lenIn || 0));
    var W = Math.max(12, (+S.widFt || 0) * 12 + (+S.widIn || 0));
    var oh = 0;
    var boardLen = W;
    var noLen = !(S.stocks && S.stocks.length);
    var minW = S.use === 'ada' ? (S.ada60 ? 60 : 36) : S.use === 'amtb' ? 42 : 0;
    var adaNarrow = minW > 0 && ((+S.widFt || 0) * 12 + (+S.widIn || 0)) > 0 && ((+S.widFt || 0) * 12 + (+S.widIn || 0)) < minW;
    var needThick = S.mode === 'mill' && !S.thick, thickErr = needThick && !!S.tried;
    var tooWide = (+S.widFt || 0) * 12 + (+S.widIn || 0) > 192;
    var tooLong = (+S.lenFt || 0) * 12 + (+S.lenIn || 0) > 1200;
    var noLength = !((+S.lenFt || 0) * 12 + (+S.lenIn || 0) > 0), noWidth = !((+S.widFt || 0) * 12 + (+S.widIn || 0) > 0);
    var blocked = noLen || adaNarrow || needThick || tooWide || tooLong || noLength || noWidth;
    var STOCKS = (S.stocks && S.stocks.length ? S.stocks : [8, 10, 12]).slice().sort(function (a, b) { return a - b; });
    var stockRows = [8, 10, 12, 14, 16].map(function (ft) {
      var on = (S.stocks || []).indexOf(ft) >= 0;
      return { label: ft + "'", on: on, pressed: on ? 'true' : 'false', style: 'min-height: 40px; min-width: 56px; padding: 0 12px; border-radius: 3px; font: inherit; font-weight: 600; cursor: pointer; ' + (on ? 'background: #2f5d3a; color: #fff; border: 2px solid #2f5d3a;' : 'background: transparent; color: #2b3238; border: 2px dashed #55606a;'),
        toggle: function () { var cur = (S.stocks || []).slice(), i = cur.indexOf(ft); if (i >= 0) cur.splice(i, 1); else cur.push(ft); self.setState({ stocks: cur }); } };
    });
    var customCut = S.mode === 'mill' && S.custom;
    function plan(n) {
      if (customCut) return { custom: true, cuts: 0, waste: 0, qty: n, per: 1, ft: null, extra: null };
      function opt(ft, k) { // cut k boards from one piece of ft stock
        var len = ft * 12;
        if (len + 0.01 < k * boardLen) return null;
        var exact = len - k * boardLen < 0.25;
        return { cuts: exact ? k - 1 : k, waste: len - k * boardLen };
      }
      var best = null;
      STOCKS.forEach(function (ft) {
        var per = Math.floor((ft * 12 + 0.01) / boardLen);
        if (per < 1) return;
        var full = Math.floor(n / per), rem = n - full * per, one = opt(ft, per);
        var cuts = full * one.cuts, waste = full * one.waste, extra = null;
        if (rem > 0) {
          STOCKS.forEach(function (ft2) {
            var o = opt(ft2, rem);
            if (o && (!extra || o.cuts < extra.cuts || (o.cuts === extra.cuts && o.waste < extra.waste - 0.01))) extra = { ft: ft2, cuts: o.cuts, waste: o.waste };
          });
          cuts += extra.cuts; waste += extra.waste;
        }
        if (!best || cuts < best.cuts || (cuts === best.cuts && waste < best.waste - 0.01)) best = { ft: ft, qty: full, per: per, cuts: cuts, waste: waste, extra: extra };
      });
      if (best && best.extra && best.extra.ft === best.ft) { best.qty += 1; best.extra = null; }
      return best;
    }

    function solve(b) {
      var n = Math.max(2, Math.round((L + target) / (b + target)));
      var best = null;
      [n - 1, n, n + 1].forEach(function (k) {
        if (k < 2) return;
        var g = (L - k * b) / (k - 1);
        var fits = g >= lo - 1e-6 && g <= hi + 1e-6;
        var score = (fits ? 0 : 100) + Math.abs(g - target);
        if (g > 0 && (!best || score < best.score)) best = { n: k, g: g, fits: fits, score: score };
      });
      return best || { n: n, g: 0, fits: false, score: 999 };
    }

    var solved = sizes.map(function (s) { var r = solve(s.w); r.p = plan(r.n); r.cuts = r.p ? r.p.cuts : 999; return { s: s, r: r }; });
    var pickBest = null;
    solved.forEach(function (o) {
      if (o.s.avoid || o.s.name === '2x4' || !o.r.p) return;
      var k = (o.r.fits ? 0 : 10000) + o.r.cuts * 10 + o.r.n / 1000;
      if (!pickBest || k < pickBest.k) pickBest = { k: k, name: o.s.name };
    });
    var activeName = S.opt === 'gap' && pickBest ? pickBest.name : S.size;
    var sizeRows = solved.map(function (o) {
      var s = o.s, r = o.r, sel = s.name === activeName, nr = s.avoid || s.name === '2x4';
      return {
        name: s.name, actual: self.frac(s.t).replace('"', '') + ' x ' + self.frac(s.w), count: r.n, cuts: r.p ? r.cuts : '-', gapFrac: self.frac(r.g),
        fitLabel: r.fits ? 'Yes' : 'No', note: s.note, badge: pickBest && s.name === pickBest.name ? 'Fewest cuts' : '',
        pick: function () { self.setState({ size: s.name, opt: 'board' }); },
        pillStyle: 'min-height: 40px; min-width: 56px; padding: 0 12px; border-radius: 3px; font: inherit; font-weight: 600; cursor: pointer; ' + (sel ? 'background: #2f5d3a; color: #fff; border: 2px solid #2f5d3a;' : (nr ? 'background: #fff; color: #55606a; border: 2px dashed #b9c4cd;' : 'background: transparent; color: #2b3238; border: 2px dashed #55606a;')),
        rowStyle: 'border-bottom: 1px solid #dee1e4;' + (sel ? ' background: #F6F7F5;' : ''),
        pressed: sel ? 'true' : 'false', _r: r, _s: s, _nr: nr
      };
    });
    var recRows = sizeRows.filter(function (x) { return !x._nr; }), notRecRows = sizeRows.filter(function (x) { return x._nr; });
    var cur = sizeRows.filter(function (x) { return x.name === activeName; })[0] || sizeRows.filter(function (x) { return x.name === '2x6'; })[0];
    var r = cur._r, sz = cur._s, buy = r.p;
    var rip = null, minRip = Math.max(3.5, sz.w / 2);
    if (S.opt === 'board' && !r.fits) {
      var clampG = function (gMin, gMax) { return gMin <= gMax + 1e-9 ? Math.min(Math.max(target, gMin), gMax) : null; };
      if (minRip <= sz.w + 1e-9) {
        // one ripped board at the end: L = k*w + k*g + x, minRip <= x <= w
        for (var kk = Math.floor(L / (sz.w + lo)); kk >= 1 && !rip; kk--) {
          var g1 = clampG(Math.max(lo, (L - sz.w) / kk - sz.w), Math.min(hi, (L - minRip) / kk - sz.w));
          if (g1 !== null) rip = { full: kk, g: g1, x: L - kk * (sz.w + g1) };
        }
        // both end boards ripped equally: L = m*w + (m+1)*g + 2e, minRip <= e <= w
        for (var m = Math.floor(L / (sz.w + lo)); m >= 0 && !rip; m--) {
          var g2 = clampG(Math.max(lo, (L - m * sz.w - 2 * sz.w) / (m + 1)), Math.min(hi, (L - m * sz.w - 2 * minRip) / (m + 1)));
          if (g2 !== null) rip = { full: m, g: g2, x: (L - m * sz.w - (m + 1) * g2) / 2, both: true };
        }
      }
      if (rip) {
        var nAll = rip.full + (rip.both ? 2 : 1);
        if (rip.x >= sz.w - 0.0625) rip = null; // the "rip" is a full board: no cut needed
        var rp = plan(nAll);
        r = { n: nAll, g: rip ? rip.g : (L - nAll * sz.w) / (nAll - 1), fits: true, p: rp, cuts: rp ? rp.cuts : 999 };
        buy = r.p;
      }
    }
    // gap spacers come in 1/16" sizes: with a ripped board, the rip takes the remainder; with full boards only, the last gap takes it
    var spacer = r.g, lastGap = null, mix = null, room = L - r.n * sz.w;
    if (rip) {
      var snapBest = null;
      [Math.round(rip.g * 16), Math.floor(rip.g * 16), Math.ceil(rip.g * 16)].forEach(function (k16) {
        var g16 = k16 / 16;
        if (g16 < lo - 1e-6 || g16 > hi + 1e-6) return;
        var x16 = rip.both ? (L - rip.full * sz.w - (rip.full + 1) * g16) / 2 : L - rip.full * (sz.w + g16);
        if (x16 < minRip - 1e-6 || x16 >= sz.w - 0.0625) return;
        if (!snapBest || Math.abs(g16 - rip.g) < Math.abs(snapBest.g - rip.g)) snapBest = { g: g16, x: x16 };
      });
      if (snapBest) { rip.g = snapBest.g; rip.x = snapBest.x; r.g = snapBest.g; }
      spacer = r.g;
    } else if (r.n >= 2) {
      var gaps = r.n - 1, g16x = r.g * 16;
      if (Math.abs(g16x - Math.round(g16x)) < 0.02) spacer = Math.round(g16x) / 16;
      else {
        var lastMin = Math.min(lo, Math.max(0.25, lo - 0.125)), pickSp = null;
        [Math.ceil(g16x) / 16, Math.floor(g16x) / 16].forEach(function (sp) {
          if (sp <= 0 || sp < lo - 1e-6 || sp > hi + 1e-6) return;
          var lg = room - (gaps - 1) * sp;
          if (lg < lastMin - 1e-6 || lg > hi + 1e-6) return;
          if (!pickSp || Math.abs(lg - sp) < Math.abs(pickSp.lg - pickSp.sp)) pickSp = { sp: sp, lg: lg };
        });
        if (pickSp) { spacer = pickSp.sp; if (Math.abs(pickSp.lg - pickSp.sp) >= 1 / 32) lastGap = pickSp.lg; }
        else { // no single spacer size fills the bridge: spacer one size under the exact gap, each gap opened slightly to absorb the rest
          mix = { sp: Math.floor(g16x) / 16, g: r.g };
          spacer = mix.sp;
        }
      }
    }
    var gapAt = function (i) { // the gap after board i (0-based) in the drawings
      if (rip) return r.g;
      if (lastGap !== null) return i < r.n - 2 ? spacer : lastGap;
      return r.g;
    };
    var gapLbl = self.frac(spacer);
    var buyTxt = buy && buy.custom ? buy.qty + ' × ' + sz.name + ' cut to ' + self.frac(boardLen) : buy ? (buy.qty ? buy.qty + ' × ' + sz.name + ' × ' + buy.ft + "'" : '') + (buy.extra ? (buy.qty ? ' + ' : '') + '1 × ' + sz.name + ' × ' + buy.extra.ft + "'" : '') : 'Wider than your longest stock';
    var wasteTxt = buy && buy.custom ? 'Custom order from your sawmill' : buy ? (buy.per > 1 ? buy.per + ' boards per ' + buy.ft + "' piece, " : '') + 'about ' + Math.round(buy.waste / 12) + ' ft offcut' : 'Special order';
    var recText = pickBest ? 'Recommended: ' + sz.name + '. It fits the ' + use.label + (customCut ? ' gap range with the fewest boards.' : ' gap range with the fewest cuts (' + r.cuts + ').') : 'No board size fits this gap range at this length. Select \u201cI\u2019ll choose the board width\u201d to compare the closest options.';

    var warns = [];
    if (!r.fits && S.opt !== 'board') warns.push('No whole number of ' + sz.name + ' gives an even gap inside the ' + use.label + ' range for this length. Try another size, or plan to rip the last board.');
    if (sz.avoid) { var why = (sz.note.match(/\(([^)]*)\)/) || [])[1]; warns.push(sz.name + ' is not recommended for cross-decking' + (why ? ' (' + why + ').' : '.')); }
    else if (sz.name === '2x4') warns.push('2x4 is not recommended for cross-decking. It needs more boards, cuts and fasteners than wider sizes.');
    if (use.id === 'ada' && r.g + shrink > adaMax + 1e-6) warns.push('After drying, the gap would exceed the ' + (adaEx ? '3/4" FSTAG exception' : '1/2" ADA') + ' limit.');

    // drawing geometry (inches across the bridge; the width direction is stretched on long, narrow bridges so the plan fills the frame)
    var sy = Math.max(1, 0.45 * L / W), H = W * sy;
    var fs = Math.max(L, H) / 34, thin = fs / 14, cw = 0.62, tk = fs * 0.5, gapE = fs * 0.3, ink = '#1f2420';
    var boards = [], bxPos = 0;
    for (var i = 0; i < r.n; i++) { var isRip = rip && (i === r.n - 1 || (rip.both && i === 0)), bwi = isRip ? rip.x : sz.w; boards.push({ x: bxPos, w: bwi, fill: isRip ? '#cfe0c8' : '#e8d9bf' }); bxPos += bwi + gapAt(i); }
    // stringers (illustration only): at least one every 24" across the width, never fewer than 2, outer ones set in from the edges
    var sw = 3.5 * sy, stringers = [], ns = Math.max(2, Math.ceil(W / 24) + 1), inset = Math.min(6, W * 0.1) * sy;
    if (S.showStr) for (var j = 0; j < ns; j++) { var sy0 = inset + (H - 2 * inset - sw) * j / (ns - 1); stringers.push({ y: sy0, h: sw, y2: sy0 + sw }); }
    var lines = [], heads = [], labs = [];
    var bx0 = 0, bx1 = L, by0 = 0, by1 = H; // bounds of everything drawn
    function grow(x0, y0, x1, y1) { bx0 = Math.min(bx0, x0); by0 = Math.min(by0, y0); bx1 = Math.max(bx1, x1); by1 = Math.max(by1, y1); }
    function ln(x1, y1, x2, y2, w) { lines.push({ x1: x1, y1: y1, x2: x2, y2: y2, w: w || thin, pw: w ? w / thin : 1 }); grow(Math.min(x1, x2), Math.min(y1, y2), Math.max(x1, x2), Math.max(y1, y2)); }
    function tick(x, y) { ln(x - tk, y + tk, x + tk, y - tk, thin * 2.2); }
    function txt(t, x, y, anchor, o) { o = o || {}; var sc = o.sc || 1, w = t.length * cw * fs * sc, x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2; labs.push({ t: t, x: x, y: y, a: anchor, knock: o.knock, u: o.u, sc: sc, v: o.v }); if (o.v) grow(x - fs * 0.6, y - w / 2 - fs * 0.3, x + fs * 0.6, y + w / 2 + fs * 0.3); else grow(x0 - fs * 0.3, y - fs * 0.6, x0 + w + fs * 0.3, y + fs * 0.6); return { x0: x0, x1: x0 + w }; }
    function tw(t) { return t.length * cw * fs; }
    // horizontal dimension at height y, extension lines from yFrom; text in a break in the line when it fits, else outside on side 'l' or 'r'
    function hdim(x1, x2, y, yFrom, t, side) {
      var dirE = y < yFrom ? -1 : 1;
      ln(x1, yFrom + dirE * gapE, x1, y + dirE * fs * 0.4); ln(x2, yFrom + dirE * gapE, x2, y + dirE * fs * 0.4);
      tick(x1, y); tick(x2, y);
      if (x2 - x1 > tw(t) + fs * 1.6) { ln(x1, y, x2, y); return txt(t, (x1 + x2) / 2, y, 'middle', { knock: true }); }
      if (side === 'l') { ln(x1 - fs * 1.2, y, x2, y); return txt(t, x1 - fs * 1.5, y, 'end'); }
      ln(x1, y, x2 + fs * 1.2, y); return txt(t, x2 + fs * 1.5, y, 'start');
    }
    function arrow(x1, y1, x2, y2) {
      ln(x1, y1, x2, y2);
      var an = Math.atan2(y2 - y1, x2 - x1), l = fs * 0.9, w = fs * 0.28, bx = x2 - l * Math.cos(an), byy = y2 - l * Math.sin(an);
      heads.push({ d: 'M' + x2 + ',' + y2 + ' L' + (bx - w * Math.sin(an)) + ',' + (byy + w * Math.cos(an)) + ' L' + (bx + w * Math.sin(an)) + ',' + (byy - w * Math.cos(an)) + ' Z' });
    }
    // note: underlined lines of text; the leader starts at the end of the first line nearest the target
    function note(ls, x, y, anchor, px, py) {
      var ext = null;
      ls.forEach(function (t, k) { var e = txt(t, x, y + k * fs * 1.35, anchor, { u: true }); labs[labs.length - 1].nk = k; if (k === 0) ext = e; });
      var sx = anchor === 'end' ? ext.x1 + fs * 0.3 : ext.x0 - fs * 0.3;
      arrow(sx, y + fs * 0.1, px, py);
    }
    var fr = self.frac;
    var nomT = sz.name, actT = '(' + fr(sz.t) + ' x ' + fr(sz.w) + ')';
    var deckNote = S.mode === 'store' ? [nomT + ' DECKING', actT] : [nomT + ' FULL-SAWN', 'DECKING'];
    var ripNote = rip ? [nomT + (S.mode === 'store' ? ' RIPPED' : ' FULL-SAWN RIPPED'), '(' + fr(sz.t) + ' x ' + fr(rip.x) + ')'] : null;
    var f0 = rip && rip.both ? rip.x + r.g : 0; // left edge of the first full board
    var hasFull = r.n - (rip ? (rip.both ? 2 : 1) : 0) > 0;
    // top row: one typical board and the gap after it
    var topY = -fs * 2.2, gapLabEnd = -1e9;
    if (r.n >= 2 || hasFull) {
      var tb0 = hasFull ? f0 : 0, tbw = hasFull ? sz.w : boards[0].w;
      if (hasFull) hdim(tb0, tb0 + tbw, topY, 0, fr(sz.w) + ' TYP.', 'l');
      // the gap dimension skips one board so it stands apart from the board dimension
      var ti = hasFull && rip && rip.both ? 1 : 0, gi = ti + 2 < r.n ? ti + 1 : ti;
      if (r.n >= 2) { var g0 = boards[gi].x + boards[gi].w; var ge = hdim(g0, g0 + r.g, topY, 0, gapLbl + ' GAP TYP.', 'r'); gapLabEnd = ge.x1; }
    }
    // right side: bridge width, text in a break
    var rX = L + fs * 2.2;
    ln(L + gapE, 0, rX + fs * 0.4, 0); ln(L + gapE, H, rX + fs * 0.4, H); ln(rX, 0, rX, H); tick(rX, 0); tick(rX, H);
    var wT = Math.floor(W / 12) + "'-" + fr(W - Math.floor(W / 12) * 12) + ' (' + fr(W) + ')';
    txt(wT, rX, H / 2, 'middle', { knock: true, v: true });
    // left side notes
    var nX = -fs * 2;
    if (rip && rip.both) note(ripNote, nX, H * 0.18, 'end', rip.x / 2, H * 0.28);
    if (hasFull) note(deckNote, nX, H * (rip && rip.both ? 0.58 : 0.4), 'end', f0 + sz.w / 2, H * (rip && rip.both ? 0.66 : 0.5));
    // last ripped board: note above the deck, top right, leader straight down into the board
    if (rip) {
      var rx = L - rip.x / 2, ntX = rx + fs * 0.8, nY = topY;
      if (ntX - fs * 2.5 < gapLabEnd) nY = topY - fs * 2.8;
      note(ripNote, ntX, nY - fs * 1.35, 'start', rx, H * 0.22);
    }
    // bottom: ripped board dimensions, then the overall length
    var rowY = H + fs * 2.2;
    if (rip) {
      if (rip.both) hdim(0, rip.x, rowY, H, fr(rip.x), 'l');
      hdim(L - rip.x, L, rowY, H, fr(rip.x), 'r');
      rowY += fs * 2.2;
    }
    hdim(0, L, rowY, H, Math.floor(L / 12) + "'-" + fr(L - Math.floor(L / 12) * 12) + ' (' + fr(L) + ')', 'r');
    var boardSpec = (function () { var nm = sz.name.split('x'), dec = function (v) { return (Math.round(v * 100) / 100) + ' in.'; }; var nom = r.n + ' boards: ' + dec(+nm[0]) + ' x ' + dec(+nm[1]) + ' x ' + dec(boardLen); var out = S.mode === 'store' ? nom + ' (actual ' + dec(sz.t) + ' x ' + dec(sz.w) + ' x ' + dec(boardLen) + ')' : nom + ' (full-sawn, actual size)'; return rip ? out + (rip.both ? '; first and last boards ripped to ' : '; last board ripped to ') + fr(rip.x).replace(/"$/, ' in.') : out; })();
    var specY = rowY + fs * 2.6;
    // the board count line now lives outside the drawing
    var pad = fs * 0.8, vbX = bx0 - pad, vbY = by0 - pad, vbW = bx1 - bx0 + pad * 2, vbH = by1 - by0 + pad * 2;
    var d = {
      vb: vbX + ' ' + vbY + ' ' + vbW + ' ' + vbH,
      L: L, H: H, boards: boards, stringers: stringers, thin: thin, dash: (fs * 0.6) + ' ' + (fs * 0.4),
      lines: lines, heads: heads
    };
    // zoom box values for one drawing ('plan' or 'side'); only one can be open at a time
    function zv(key) {
      var isOpen = S.zoomOpen === key;
      return {
        open: isOpen, closed: !isOpen, ref: self._refs[key],
        wrap: isOpen ? 'position: fixed; top: calc(var(--tt-vp-top, 0px) + var(--tt-vp-h, 100vh) / 2); left: 50%; transform: translate(-50%, -50%); width: min(1100px, calc(100vw - 32px)); height: min(820px, calc(var(--tt-vp-h, 100vh) - 32px)); z-index: 1001; background: #fff; border: 1.5px solid #2b3238; border-radius: 12px; box-shadow: 4px 4px 0 #2b3238; display: flex; flex-direction: column; padding: 12px 16px 16px; box-sizing: border-box' : 'position: relative; background: #fbfaf6; border: 1px solid #e6e0d3',
        scroll: isOpen ? 'flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; background: #fbfaf6; border: 1px solid #e6e0d3; border-radius: 6px; cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none' : 'cursor: zoom-in',
        inner: isOpen ? 'flex: none; margin: auto 0; width: ' + ((S.zoom || 1) * 100) + '%; min-width: 100%' : '',
        openZoom: function () { self.setState({ zoomOpen: key, zoom: 1 }); },
        inlineClick: function () { if (!S.zoomOpen) self.setState({ zoomOpen: key, zoom: 1 }); }
      };
    }
    function mapLabs(list, vx, vy, vw, vh, f) {
      return list.map(function (b) {
        var tf = b.v ? 'translate(-50%, -50%); writing-mode: vertical-rl; padding: 0.35em 0' : b.a === 'start' ? 'translate(0, -50%)' : b.a === 'end' ? 'translate(-100%, -50%)' : 'translate(-50%, -50%)';
        return { text: b.t, style: (b.knock ? 'background: #fbfaf6; padding: 0 0.35em; ' : '') + (b.u ? 'text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.2em; ' : '') + 'position: absolute; left: ' + ((b.x - vx) / vw * 100) + '%; top: ' + ((b.y - vy) / vh * 100) + '%; transform: ' + tf + '; font-size: ' + (f * b.sc / vw * 100) + 'cqw; line-height: 1; white-space: nowrap; color: ' + ink + '; font-family: ui-monospace, Menlo, Consolas, monospace' };
      });
    }
    d.labels = mapLabs(labs, vbX, vbY, vbW, vbH, fs);


    // ---- ROTATED TOP VIEW: length runs down the page, every label stays upright
    var ROT = !!S.rot, planLabsR = null, rvb = null;
    if (ROT) {
      lines = []; heads = []; labs = [];
      bx0 = 0; by0 = 0; bx1 = H; by1 = L;
      // vertical dimension at x, extension lines from xFrom; horizontal text beside it ('l' left or 'r' right), or in a break with 'c'
      var vdim = function (y1, y2, x, xFrom, t, side, before) {
        var dirE = x < xFrom ? -1 : 1;
        ln(xFrom + dirE * gapE, y1, x + dirE * fs * 0.4, y1); ln(xFrom + dirE * gapE, y2, x + dirE * fs * 0.4, y2);
        tick(x, y1); tick(x, y2);
        if (side === 'c' && y2 - y1 > fs * 2.4) { ln(x, y1, x, y2); return txt(t, x, (y1 + y2) / 2, 'middle', { knock: true }); }
        ln(x, y1, x, y2);
        // too short for the text: run the line past one end and set the text there (before = above, else below)
        var short = y2 - y1 < fs * 1.6, ty = short ? (before ? y1 - fs * 1.4 : y2 + fs * 1.4) : (y1 + y2) / 2;
        if (short) { if (before) ln(x, y1 - fs * 1.4, x, y1); else ln(x, y2, x, y2 + fs * 1.4); }
        return side === 'l' ? txt(t, x - fs * 0.6, ty, 'end') : txt(t, x + fs * 0.6, ty, 'start');
      };
      d.boards = boards.map(function (b) { return { rx: 0, ry: b.x, rw: H, rh: b.w, fill: b.fill }; });
      d.sdash = [];
      stringers.forEach(function (st) { d.sdash.push({ x1: st.y, y1: 0, x2: st.y, y2: L }); d.sdash.push({ x1: st.y2, y1: 0, x2: st.y2, y2: L }); });
      // left: typical board and gap
      var lx = -fs * 2.2;
      if (hasFull) vdim(f0, f0 + sz.w, lx, 0, fr(sz.w) + ' TYP.', 'l', true);
      var rti = hasFull && rip && rip.both ? 1 : 0, rgi = rti + 2 < r.n ? rti + 1 : rti, gEnd = 0;
      if (r.n >= 2) { var rg0 = boards[rgi].x + boards[rgi].w; vdim(rg0, rg0 + r.g, lx, 0, gapLbl + ' GAP TYP.', 'l'); gEnd = rg0 + r.g + fs * 2; }
      // left: notes
      if (rip && rip.both) note(ripNote, -fs * 2, Math.max(gEnd + fs * 3.2, rip.x + fs * 4.5), 'end', H * 0.3, rip.x / 2);
      if (hasFull) { var mb = Math.floor(r.n / 2); if (rip && (mb === r.n - 1 || (rip.both && mb === 0))) mb = Math.max(0, mb - 1); var mbY = boards[mb].x + boards[mb].w / 2; note(deckNote, -fs * 2, mbY - fs * 0.6, 'end', H * 0.35, mbY); }
      if (rip) note(ripNote, -fs * 2, L - rip.x / 2 - fs * 4, 'end', H * 0.3, L - rip.x / 2);
      // right: ripped boards, then the overall length
      var rx1 = H + fs * 2.2, extra = 0;
      if (rip) {
        var e1 = null;
        if (rip.both) e1 = vdim(0, rip.x, rx1, H, fr(rip.x), 'r');
        var e2 = vdim(L - rip.x, L, rx1, H, fr(rip.x), 'r');
        extra = (e2.x1 - rx1) + fs * 1.5;
      }
      var lenT = Math.floor(L / 12) + "'-" + fr(L - Math.floor(L / 12) * 12) + ' (' + fr(L) + ')';
      vdim(0, L, rx1 + extra + tw(lenT) / 2 + fs, H, lenT, 'c');
      // turn the drawing 90 degrees counterclockwise: the right end of the bridge goes to the top
      var fy = function (y) { return L - y; };
      lines.forEach(function (l) { l.y1 = fy(l.y1); l.y2 = fy(l.y2); if (l.pw !== 1) { var t0 = l.x1; l.x1 = l.x2; l.x2 = t0; } });
      heads.forEach(function (h) { h.d = h.d.replace(/(-?[\d.e-]+),(-?[\d.e-]+)/g, function (m, a, b) { return a + ',' + fy(+b); }); });
      labs.forEach(function (b) { b.y = fy(b.y) + (b.nk ? 2 * b.nk * fs * 1.35 : 0); });
      d.boards.forEach(function (b) { b.ry = L - b.ry - b.rh; });
      var ob0 = by0; by0 = fy(by1); by1 = fy(ob0);
      labs.forEach(function (b) { if (b.nk) by1 = Math.max(by1, b.y + fs); });
      // top: bridge width (drawn after the turn so it stays on top)
      hdim(0, H, -fs * 2.2, 0, Math.floor(W / 12) + "'-" + fr(W - Math.floor(W / 12) * 12) + ' (' + fr(W) + ')', 'r');
      var rp = fs * 0.8;
      rvb = [bx0 - rp, by0 - rp, bx1 - bx0 + rp * 2, by1 - by0 + rp * 2];
      planLabsR = labs;
      d.lines = lines; d.heads = heads;
    } else {
      d.boards = boards.map(function (b) { return { rx: b.x, ry: 0, rw: b.w, rh: H, fill: b.fill }; });
      d.sdash = [];
      stringers.forEach(function (st) { d.sdash.push({ x1: 0, y1: st.y, x2: L, y2: st.y }); d.sdash.push({ x1: 0, y1: st.y2, x2: L, y2: st.y2 }); });
    }
    // side view: same horizontal scale and frame as the plan so the two line up; height stretched so board ends read
    var planLabs = labs;
    var T = sz.t, SD = S.showStr ? 7.25 : 0, svB = boards.map(function (b) { return { x: b.x, w: b.w, fill: b.fill }; }), Ld = L;
    var Treal = T, kV = Math.max(1, 0.1 * L / (T + 7.25)); T = T * kV; SD = SD * kV;
    lines = []; heads = []; labs = [];
    bx0 = 0; by0 = 0; bx1 = Ld; by1 = T + SD;
    var dashes = [];
    if (SD) { dashes.push({ x1: 0, y1: T + SD, x2: Ld, y2: T + SD }); dashes.push({ x1: 0, y1: T, x2: 0, y2: T + SD }); dashes.push({ x1: Ld, y1: T, x2: Ld, y2: T + SD }); }
    // top row: typical board and gap, as on the plan
    var sTop = -fs * 2.2, sGapEnd = -1e9;
    if (r.n >= 2 || hasFull) {
      if (hasFull) hdim(f0, f0 + sz.w, sTop, 0, fr(sz.w) + ' TYP.', 'l');
      var sti = hasFull && rip && rip.both ? 1 : 0, sgi = sti + 2 < r.n ? sti + 1 : sti;
      if (r.n >= 2) { var sg0 = svB[sgi].x + svB[sgi].w; sGapEnd = hdim(sg0, sg0 + r.g, sTop, 0, gapLbl + ' GAP TYP.', 'r').x1; }
    }
    // board thickness on the left: arrows from outside, text to their left
    var tX = -fs * 1.0;
    ln(-gapE, 0, tX - fs * 0.4, 0); ln(-gapE, T, tX - fs * 0.4, T);
    arrow(tX, -fs * 1.4, tX, 0); arrow(tX, T + fs * 1.4, tX, T);
    txt(fr(Treal) + (S.mode === 'store' ? ' THICK (ACTUAL)' : ' THICK'), tX - fs * 0.7, T / 2, 'end');
    // stringer label inside the outline
    if (SD) { var stT = 'STRINGER (ILLUSTRATION ONLY)'; txt(stT, Ld / 2, T + SD * 0.62, 'middle', { sc: Math.min(0.8, Ld * 0.9 / tw(stT)) }); }
    // bottom: ripped boards, then the overall length (notes live on the plan)
    var sRow = T + SD + fs * 2.2;
    if (rip) {
      if (rip.both) hdim(0, rip.x, sRow, T, fr(rip.x), 'l');
      hdim(Ld - rip.x, Ld, sRow, T, fr(rip.x), 'r');
      sRow += fs * 2.2;
    }
    hdim(0, Ld, sRow, T, Math.floor(L / 12) + "'-" + fr(L - Math.floor(L / 12) * 12) + ' (' + fr(L) + ')', 'r');
    // shared horizontal frame for both drawings
    var sPad = fs * 0.8, ux0 = Math.min(vbX, bx0 - sPad), ux1 = Math.max(vbX + vbW, bx1 + sPad), uW = ux1 - ux0;
    var svY = by0 - sPad, svH = by1 - by0 + sPad * 2;
    d.vb = ux0 + ' ' + vbY + ' ' + uW + ' ' + vbH;
    d.labels = mapLabs(planLabs, ux0, vbY, uW, vbH, fs);
    if (ROT) { d.vb = rvb.join(' '); d.labels = mapLabs(planLabsR, rvb[0], rvb[1], rvb[2], rvb[3], fs); }
    var ftOnly = function (v) { return Math.floor(v / 12) + "'-" + fr(v - Math.floor(v / 12) * 12); }, planDims = ftOnly(L) + ' x ' + ftOnly(W) + ' (' + fr(L) + ' x ' + fr(W) + ')';
    var sv = { Ld: Ld, SD: SD, vb: ux0 + ' ' + svY + ' ' + uW + ' ' + svH, T: T, boards: svB, dashes: dashes, lines: lines, heads: heads, labels: mapLabs(labs, ux0, svY, uW, svH, fs), spec: boardSpec };

    // results section: specifications, purchase list and cuts, install steps
    var rs = (function () {
      var fi = function (v) { var ft = Math.floor((v + 1e-6) / 12); return ft + "'-" + fr(v - ft * 12); };
      var fiP = function (v) { return fi(v) + ' (' + fr(v) + ')'; };
      var isStore = S.mode === 'store', nr = rip ? (rip.both ? 2 : 1) : 0, nFull = r.n - nr;
      var ripNom = rip ? sz.name.split('x')[0] + 'x' + fr(rip.x).replace('"', '') : '';
      var actual = function (wd, len) { return (isStore ? 'actual ' : '') + fr(sz.t) + ' x ' + fr(wd) + ' x ' + fr(len); };
      var specs = [
        { k: 'Trail use', v: [use.label] },
        { k: 'Lumber source', v: [isStore ? 'Store-bought (Nominal sizes)' : 'Sawmill (Full-sawn sizes)'] },
        { k: 'Bridge length', v: [fiP(L)] },
        { k: 'Bridge width', v: [fiP(W)] }
      ];
      // stock boards, one entry per board: pieces used from it
      var stock = [], buyRows = [];
      if (buy && buy.custom) {
        for (var a = 0; a < r.n; a++) stock.push({ ft: boardLen / 12, k: 1 });
        buyRows.push({ qty: r.n, len: boardLen });
      } else if (buy) {
        var left = r.n;
        for (var a2 = 0; a2 < buy.qty; a2++) { stock.push({ ft: buy.ft, k: Math.min(buy.per, left) }); left -= Math.min(buy.per, left); }
        if (buy.extra) { stock.push({ ft: buy.extra.ft, k: left }); left = 0; }
        if (buy.qty) buyRows.push({ qty: buy.qty, len: buy.ft * 12 });
        if (buy.extra) buyRows.push({ qty: 1, len: buy.extra.ft * 12 });
      }
      // the ripped pieces come from the last stock boards
      var rLeft = nr, one = -1;
      for (var b1 = stock.length - 1; b1 >= 0 && one < 0; b1--) if (stock[b1].k >= nr) one = b1;
      if (nr && one >= 0) { stock[one].r = nr; rLeft = 0; }
      for (var b2 = stock.length - 1; b2 >= 0 && rLeft > 0; b2--) { var t = Math.min(rLeft, stock[b2].k); stock[b2].r = t; rLeft -= t; }
      var treat = isStore ? 'Ground Contact (UC4A)' : 'Usually untreated. Ask your sawmill.';
      var purch = buyRows.map(function (b) { return '(' + b.qty + ') ' + sz.name + ' x ' + fi(b.len) + ' (' + actual(sz.w, b.len) + ')'; });
      if (!buy) purch = ['Wider than your longest stock length. Order boards at least ' + fi(W) + ' long.'];
      else if (isStore) purch.push('Pressure treated, Ground Contact (UC4A)');
      specs.push({ k: 'Board purchases', v: purch });
      var deck = ['(' + nFull + ') ' + sz.name + ' x ' + fi(boardLen) + ' (' + actual(sz.w, boardLen) + ')'];
      if (rip) deck.push('(' + nr + ') ' + ripNom + ' x ' + fi(boardLen) + ' (' + actual(rip.x, boardLen) + ')');
      specs.push({ k: 'Decking', v: deck });
      var f32 = function (v) { var k = Math.round(v * 32); return k % 2 ? (Math.floor(k / 32) ? Math.floor(k / 32) + '-' : '') + (k % 32) + '/32"' : fr(v); };
      var left16 = mix ? room - (r.n - 1) * mix.sp : 0, per32 = mix ? (left16 / (r.n - 1) < 1 / 64 ? 'less than 1/32"' : f32(left16 / (r.n - 1))) : '';
      var gapV = mix ? fr(mix.sp) + ' spacer, boards spread slightly (actual gap between ' + fr(mix.sp) + ' and ' + fr(mix.sp + 1 / 16) + ')'
        : lastGap !== null ? gapLbl + ' (same gap between every board, except a ' + fr(lastGap) + ' last gap)'
        : gapLbl + ' (same gap between every board)';
      specs.push({ k: 'Gap (typical)', v: [gapV] });
      specs.forEach(function (s, i) { s.v = s.v.map(function (t) { return { t: t }; }); });

      // cut rows: group stock boards that are cut the same way
      var groups = [];
      stock.forEach(function (s) {
        var key = s.ft + '/' + s.k + '/' + (s.r || 0), last = groups[groups.length - 1];
        if (last && last.key === key) last.n++; else groups.push({ key: key, ft: s.ft, k: s.k, r: s.r || 0, n: 1 });
      });
      var maxLen = Math.max.apply(null, groups.map(function (g) { return g.ft * 12; }).concat([boardLen]));
      var X0 = 88, Y0 = 60, BW = 56, H = 380, sc = H / maxLen, ink = '#2b3238';
      var totCuts = 0, totRips = 0, offcuts = {};
      var cutRows = groups.map(function (g, gi) {
        var len = g.ft * 12, off = len - g.k * boardLen, exact = off < 0.25 || (buy && buy.custom), cuts = buy && buy.custom ? 0 : exact ? g.k - 1 : g.k;
        totCuts += cuts * g.n; totRips += g.r * g.n;
        if (!exact) offcuts[fi(off)] = (offcuts[fi(off)] || 0) + g.n;
        var bd = g.n === 1 ? '1 board' : g.n + ' boards', each = g.n === 1 ? '' : ' each';
        var title = buy && buy.custom
          ? bd + ' (' + fi(len) + ')' + (g.r ? ': rip ' + (g.n === 1 ? 'it' : 'each') + ' to ' + fr(rip.x) + ' wide' : '')
          : bd + ' (' + fi(len) + '): ' + (exact ? 'cut' + each + ' into ' + g.k + ' pieces at ' : 'cut ' + (g.k === 1 ? '1 piece' : g.k + ' pieces') + each + ' at ') + fiP(boardLen)
            + (g.r ? ', then rip ' + (g.r === 1 ? 'one piece' : g.r + ' pieces') + ' to ' + fr(rip.x) + ' wide' : '');
        var dk = (g.k - g.r) * g.n, rk = g.r * g.n, parts = [];
        if (dk) parts.push(dk + ' deck board' + (dk === 1 ? '' : 's'));
        if (rk) parts.push(rk + ' ripped deck board' + (rk === 1 ? '' : 's'));
        var ops = [];
        if (cuts) ops.push(cuts + ' cut' + (cuts === 1 ? '' : 's') + (g.n > 1 ? ' per board' : ''));
        if (g.r) ops.push(g.r + ' rip' + (g.r === 1 ? '' : 's') + (g.n > 1 ? ' per board' : ''));
        var sub = 'Makes ' + parts.join(' and ') + (ops.length ? ' (' + ops.join(' and ') + ')' : '') + (exact ? '' : ', with a ' + fi(off) + ' offcut' + (g.n > 1 ? ' from each' : ''));
        // sketch: the stock board stands up, pieces stacked top to bottom
        var rects = [], lines = [], texts = [], y = Y0, ph = boardLen * sc;
        var T = function (x, yy, t, a, c, fw, fs) { texts.push({ x: x, y: yy, t: t, a: a, c: c || ink, fw: fw || 400, fs: fs || 12 }); };
        var fit = function (t, room) { return Math.max(7, Math.min(12, (room - 6) / (t.length * 0.62))); };
        var vdim = function (y1, y2, lab, col) { var c = col || ink; lines.push({ x1: X0 - 14, y1: y1, x2: X0 - 14, y2: y2, dash: '', sw: 1, c: c }, { x1: X0 - 19, y1: y1, x2: X0 - 9, y2: y1, dash: '', sw: 1, c: c }, { x1: X0 - 19, y1: y2, x2: X0 - 9, y2: y2, dash: '', sw: 1, c: c }); if (y2 - y1 >= 14) T(X0 - 20, (y1 + y2) / 2, lab, 'end', c); };
        var words = function (cx, cy, list, room, h, col, fw) { var fs = Math.min.apply(null, list.map(function (w) { return fit(w, room); })); if (h < list.length * fs * 1.2 + 4) list = [list.join(' ').length * fs * 0.62 < room - 4 ? list.join(' ') : list[0]]; if (h < fs + 2) return; list.forEach(function (w, i) { T(cx, cy + (i - (list.length - 1) / 2) * fs * 1.15, w, 'middle', col, fw, fs); }); };
        for (var p = 0; p < g.k; p++) {
          if (p < g.r) {
            var rw = BW * rip.x / sz.w;
            rects.push({ x: X0, y: y, w: rw, h: ph, f: '#cfe3d3' }, { x: X0 + rw, y: y, w: BW - rw, h: ph, f: 'url(#tt-hatch)' });
            lines.push({ x1: X0 + rw, y1: y, x2: X0 + rw, y2: y + ph, dash: '6 4', sw: 1.5, c: ink });
            if (fit('RIPPED', rw) >= 10) words(X0 + rw / 2, y + ph / 2, ['RIPPED'], rw, ph, ink, 700);
            else if (ph >= 14) { T(X0 + BW / 2, y + ph / 2, 'RIPPED', 'middle', ink, 700, 10); texts[texts.length - 1].bg = '#cfe3d3'; }
            if (p === 0) { lines.push({ x1: X0, y1: Y0 - 10, x2: X0 + rw, y2: Y0 - 10, dash: '', sw: 1, c: ink }, { x1: X0, y1: Y0 - 15, x2: X0, y2: Y0 - 5, dash: '', sw: 1, c: ink }, { x1: X0 + rw, y1: Y0 - 15, x2: X0 + rw, y2: Y0 - 5, dash: '', sw: 1, c: ink }); T(X0 + rw / 2, Y0 - 22, fr(rip.x), 'middle'); texts[texts.length - 1].knock = true; }
            T(X0 + BW + 10, y + ph / 2, 'RIP', 'start', ink, 700);
          } else {
            rects.push({ x: X0, y: y, w: BW, h: ph, f: '#f2eadb' });
            words(X0 + BW / 2, y + ph / 2, ['DECK', 'BOARD'], BW, ph, ink, 700);
          }
          vdim(y, y + ph, fr(boardLen));
          y += ph;
          if (p < g.k - 1 || !exact) { lines.push({ x1: X0 - 6, y1: y, x2: X0 + BW + 6, y2: y, dash: '6 4', sw: 1.5, c: ink }); if (!(buy && buy.custom)) T(X0 + BW + 10, y, 'CUT', 'start', ink, 700); }
        }
        if (!exact) {
          var oh = off * sc;
          rects.push({ x: X0, y: y, w: BW, h: oh, f: 'url(#tt-hatch)' });
          words(X0 + BW / 2, y + oh / 2, ['OFFCUT'], BW, oh, '#55606a', 400);
          vdim(y, y + oh, fr(off), '#55606a');
        }
        // overall board width (top) and length (right)
        var wy = Y0 - (g.r ? 36 : 12);
        lines.push({ x1: X0, y1: wy, x2: X0 + BW, y2: wy, dash: '', sw: 1, c: ink }, { x1: X0, y1: wy - 5, x2: X0, y2: wy + 5, dash: '', sw: 1, c: ink }, { x1: X0 + BW, y1: wy - 5, x2: X0 + BW, y2: wy + 5, dash: '', sw: 1, c: ink });
        T(X0 + BW / 2, wy - 11, fr(sz.w), 'middle');
        lines.push({ x1: X0, y1: wy + 5, x2: X0, y2: Y0 - 3, dash: '', sw: 0.75, c: ink }, { x1: X0 + BW, y1: wy + 5, x2: X0 + BW, y2: Y0 - 3, dash: '', sw: 0.75, c: ink });
        var lx = X0 - 56, ly1 = Y0, ly2 = Y0 + len * sc;
        lines.push({ x1: lx, y1: ly1, x2: lx, y2: ly2, dash: '', sw: 1, c: ink }, { x1: lx - 5, y1: ly1, x2: lx + 5, y2: ly1, dash: '', sw: 1, c: ink }, { x1: lx - 5, y1: ly2, x2: lx + 5, y2: ly2, dash: '', sw: 1, c: ink });
        lines.push({ x1: lx + 5, y1: ly1, x2: X0 - 22, y2: ly1, dash: '', sw: 0.75, c: ink }, { x1: lx + 5, y1: ly2, x2: X0 - 22, y2: ly2, dash: '', sw: 0.75, c: ink });
        T(lx - 10, (ly1 + ly2) / 2, fi(len) + ' (' + fr(len) + ')', 'middle'); texts[texts.length - 1].rot = true;
        // keep right-side labels apart: drop a CUT label that sits on a RIP label
        texts = texts.filter(function (t) { return !(t.t === 'CUT' && texts.some(function (o) { return o.t === 'RIP' && Math.abs(o.y - t.y) < 14; })); });
        var VW = X0 + BW + 48, VH = Y0 + len * sc + 12;
        texts.forEach(function (t) { t.style = 'position: absolute; left: ' + (t.x / VW * 100) + '%; top: ' + (t.y / VH * 100) + '%; transform: translate(' + (t.a === 'end' ? '-100%' : t.a === 'start' ? '0' : '-50%') + ', -50%)' + (t.rot ? ' rotate(-90deg)' : '') + '; white-space: nowrap; line-height: 1; font-family: \'Courier Prime\', ui-monospace, monospace; font-size: ' + (t.fs / VW * 100) + 'cqw; font-weight: ' + t.fw + '; color: ' + t.c + (t.bg ? '; background: ' + t.bg + '; padding: 0.15em 0.25em; border: 1px solid #2b3238' : '') + (t.knock ? '; background: #fff; padding: 0.1em 0.2em' : ''); });
        return { title: title, sub: sub, vb: '0 0 ' + VW + ' ' + VH, rects: rects, lines: lines, texts: texts, boxW: VW + 'px',
          frame: { x: X0, y: Y0, w: BW, h: len * sc } };
      });
      var leftover = [];
      Object.keys(offcuts).forEach(function (k) { leftover.push('(' + offcuts[k] + ') ' + k + ' offcut' + (offcuts[k] === 1 ? '' : 's')); });
      if (rip) { var strip = sz.w - rip.x - 0.125; if (strip >= 0.25) leftover.push('(' + nr + ') rip strip' + (nr === 1 ? '' : 's') + ', about ' + fr(strip) + ' x ' + fi(boardLen) + ' (scrap)'); }
      var totals = [{ k: 'Crosscuts', v: String(totCuts) }, { k: 'Rips', v: String(totRips) }, { k: 'Leftover', v: leftover.length ? leftover.join(', ') : 'None', small: true }];

      // install steps
      var steps = [];
      steps.push('Install the stringers according to the bridge design from a qualified person.');
      steps.push('If the boards are pressure treated, brush a field preservative (such as copper naphthenate) on every cut end' + (rip ? ' and rip edge' : '') + ' before installing.');
      steps.push('Make ' + gapLbl + ' gap spacers (one for each stringer) to expedite decking installation.');
      steps.push('If possible, lay out all the deck boards on the stringers with the spacers before fastening.' + (rip ? (rip.both ? ' Check that the ripped boards fit at each end.' : ' Check that the ripped board fits at the far end.') : ''));
      steps.push('Start fastening with the first ' + (rip && rip.both ? 'ripped ' + fr(rip.x) + ' board' : 'board') + '. Set it flush with the start of the bridge, square to the stringers and centered across the width, then fasten it to every stringer. Predrill holes near the board ends so they don’t split (predrill every hole in dense hardwoods like oak or locust).');
      steps.push(mix ? 'Place the next board against the spacers, fasten it, and repeat. Spread each board slightly (about ' + per32 + ' per gap) to absorb the ' + fr(left16) + ' left over, so the last board finishes flush with the end of the bridge.' : 'Place the next board against the spacers, fasten it, and repeat.');
      steps.push('If fastening as you go, every 5 boards measure what is left to the far end. It should match the plan; adjust the next few gaps slightly if it drifts.');
      if (rip) steps.push(rip.both ? 'Install the second ripped ' + fr(rip.x) + ' board last, at the far end. It should finish flush with the end of the bridge.' : 'Install the ripped ' + fr(rip.x) + ' board last, at the far end. It should finish flush with the end of the bridge.');
      else if (lastGap !== null) steps.push('The last gap will be ' + fr(lastGap) + ', a little ' + (lastGap < spacer ? 'smaller' : 'larger') + ' than the others. The last board should finish flush with the end of the bridge.');
      else steps.push('The last board should finish flush with the end of the bridge.');
      // notes box above the plan
      var notes = [], rangeTxt = ' gap range (' + fr(use.min) + ' to ' + fr(use.max) + ')';
      if (S.opt !== 'board') notes.push(pickBest ? { k: 'Recommended board size:', t: sz.name + '. Fits the ' + use.label + rangeTxt + (customCut ? ' with the fewest boards.' : ' with the fewest cuts (' + r.cuts + ').') } : { k: 'Board size:', t: 'No board size fits the ' + use.label + rangeTxt + ' at this length with full boards. Select \u201cI\u2019ll choose the board width\u201d to compare sizes with a ripped board.' });
      else notes.push({ k: 'Board size:', t: sz.name + ' (selected).' });
      if (rip) notes.push({ k: rip.both ? 'Ripped boards:' : 'Ripped board:', t: rip.both ? 'Rip the first and last boards to ' + fr(rip.x) + ' wide before going to the site. Install one ripped board at each end. Each one finishes flush with the end of the bridge.' : 'Rip the last board to ' + fr(rip.x) + ' wide before going to the site. Install it last. It finishes flush with the far end of the bridge.' });
      else if (S.opt === 'board' && !r.fits) notes.push({ k: 'Ripped board:', t: 'No rip works here. Any ripped board would be narrower than ' + fr(minRip) + ' at this gap range. Try another board width or length.' });
      if (mix) notes.push({ k: 'Gap:', t: 'This tool uses measurements in 1/16\" increments. The actual gap falls between ' + fr(mix.sp) + ' and ' + fr(mix.sp + 1 / 16) + '. Use ' + (/^(8|11|18)\b|^(8|11|18)[\-\/"]/.test(fr(mix.sp)) ? 'an ' : 'a ') + fr(mix.sp) + ' spacer for the gap, and there will be ' + fr(left16) + ' of space left over to absorb. An easy way to handle this is to spread the boards slightly during installation, about ' + per32 + ' per gap.' });
      else if (lastGap !== null) notes.push({ k: 'Gap:', t: 'Use ' + gapLbl + ' spacers between every board. The last gap will be ' + fr(lastGap) + '. That is ' + fr(Math.abs(spacer - lastGap)) + ' ' + (lastGap < spacer ? 'smaller' : 'larger') + ' than the rest.' });
      else if (r.n >= 2) notes.push({ k: 'Gap:', t: 'Use ' + gapLbl + ' spacers between every board.' });
      var swap = null;
      if (S.opt === 'board' && pickBest && pickBest.name !== sz.name) {
        var bestRow = sizeRows.filter(function (x) { return x.name === pickBest.name; })[0], curCuts = buy ? buy.cuts : 0, curOps = curCuts + nr;
        var fewer = bestRow && !customCut && bestRow._r.cuts < curOps, noRip = bestRow && nr > 0 && !cur._nr;
        var curTxt = curOps + ' cuts' + (nr ? ' (' + curCuts + ' crosscuts and ' + nr + ' rip' + (nr > 1 ? 's' : '') + ')' : '');
        if (fewer || noRip) swap = {
          k: fewer ? 'Fewer cuts:' : 'No ripping:',
          t: pickBest.name + ' boards will fit this bridge with no ripping.' + (customCut ? '' : ' That takes ' + bestRow._r.cuts + ' cuts. ' + sz.name + ' takes ' + curOps + ' cuts' + (nr ? ': ' + curCuts + ' crosscuts and ' + nr + ' rip' + (nr > 1 ? 's' : '') : '') + '.'),
          link: 'Switch to ' + pickBest.name + '?', go: function () { self.setState({ size: pickBest.name }); } };
      }
      // keep sizes like 1-1/2" and 4'-0" on one line
      var nb = function (t) { return String(t).replace(/(\d)-(\d)/g, '$1\u2011$2').replace(/'-/g, "'\u2011"); };
      specs.forEach(function (s) { s.v.forEach(function (l) { l.t = nb(l.t); }); });
      cutRows.forEach(function (c) { c.title = nb(c.title); c.sub = nb(c.sub); });
      notes.forEach(function (n) { n.t = nb(n.t); n.ks = n.warn ? 'font-weight: 700; color: #8a4b12' : 'font-weight: 700; color: #2C3E50'; });
      if (swap) swap.t = nb(swap.t);
      totals.forEach(function (t) { t.v = nb(t.v); });
      steps = steps.map(nb);
      return {
        specs: specs, notes: notes, warns: warns.map(function (w) { return { t: nb(w) }; }), hasWarns: warns.length > 0, swap: swap, hasSwap: !!swap,
        deckRows: (specs.filter(function (x) { return x.k === 'Decking'; })[0] || { v: [] }).v, gapNote: (notes.filter(function (x) { return x.k === 'Gap:'; })[0] || { t: '' }).t, hasGapNote: notes.some(function (x) { return x.k === 'Gap:'; }),
        hasBuy: !!buy, buy: buyRows.map(function (b) { return { qty: b.qty, board: nb(sz.name + ' x ' + fi(b.len)), actual: nb(fr(sz.t) + ' x ' + fr(sz.w) + ' x ' + fr(b.len)), treat: treat }; }),
        hasCuts: cutRows.length > 0 && !(buy && buy.custom && !rip), cuts: buy && buy.custom ? cutRows.filter(function (c, i) { return groups[i].r; }) : cutRows,
        customNote: buy && buy.custom ? 'Your sawmill cuts the boards to the bridge width, so there are no crosscuts.' + (rip ? '' : ' No rips are needed.') : '',
        totals: totals, steps: steps.map(function (s, i) { return { n: i + 1, t: s }; })
      };
    })();

    var on = 'flex: 1; min-height: 52px; padding: 6px 8px; border: 2px solid #2f5d3a; border-radius: 6px; font: inherit; font-weight: 600; cursor: pointer; background: #2f5d3a; color: #fff; line-height: 1.25';
    var off = 'flex: 1; min-height: 52px; padding: 6px 8px; border: 2px dashed #55606a; border-radius: 6px; font: inherit; font-weight: 600; cursor: pointer; background: transparent; color: #2b3238; line-height: 1.25';
    function totSetter(fk, ik) { return function (e) { var v = e.target.value; if (v === '') return; v = Math.max(0, +v); var ft = Math.floor(v / 12), o = {}; o[fk] = ft; o[ik] = Math.round((v - ft * 12) * 100) / 100; self.setState(o); }; }
    function setter(k) { return function (e) { var v = e.target.value; if (/In$/.test(k) && v !== '' && +v > 12) { v = 12; e.target.value = 12; } var o = {}; o[k] = v; self.setState(o); }; }

    // Snapshot for the anonymous usage log (usage.js). Null while results are hidden.
    self._usage = null;
    if (hasUse && !blocked) {
      var nomW = +sz.name.split('x')[1], nomT = +sz.name.split('x')[0], stockBuy = [];
      if (buy && buy.custom) stockBuy.push({ qty: r.n, ft: Math.round(boardLen / 12 * 1000) / 1000 });
      else if (buy) {
        if (buy.qty) stockBuy.push({ qty: buy.qty, ft: buy.ft });
        if (buy.extra) stockBuy.push({ qty: 1, ft: buy.extra.ft });
      }
      var bf = 0;
      stockBuy.forEach(function (b) { bf += b.qty * nomT * nomW * b.ft / 12; });
      var r3 = function (v) { return Math.round(v * 1000) / 1000; };
      self._usage = {
        inputs: {
          trailUse: S.use, lumber: S.mode, thickness: S.mode === 'mill' ? S.thick : null,
          lengthIn: r3(L), widthIn: r3(W), units: S.units, optimize: S.opt === 'gap' ? 'fewest-cuts' : 'choose-width',
          boardPicked: S.opt === 'board' ? S.size : null, stockLengthsFt: STOCKS,
          wetShrinkage: wet, ada60: S.use === 'ada' ? !!S.ada60 : null, adaException: S.use === 'ada' ? !!S.adaEx : null,
          millCutsToWidth: S.mode === 'mill' ? !!S.custom : null
        },
        results: {
          boardSize: sz.name, boards: r.n, spacerIn: r3(spacer), fitsGapRange: !!r.fits,
          rippedBoards: rip ? (rip.both ? 2 : 1) : 0, ripWidthIn: rip ? r3(rip.x) : null,
          crosscuts: buy ? buy.cuts : null, stockBought: stockBuy,
          boardFeet: r3(bf), deckAreaSqFt: r3(L * W / 144), lengthFt: r3(L / 12)
        }
      };
    }

    return {
      storeOn: S.mode === 'store' ? 'true' : 'false', millOn: S.mode === 'mill' ? 'true' : 'false', gapOn: S.opt === 'gap' ? 'true' : 'false', boardOn: S.opt === 'board' ? 'true' : 'false',
      storeStyle: S.mode === 'store' ? on : off, millStyle: S.mode === 'mill' ? on : off,
      pickStore: function () { self.setState({ mode: 'store', size: '2x6' }); },
      pickMill: function () { self.setState({ mode: 'mill', size: (S.thick || 2) + 'x6' }); },
      t2On: S.thick === 2 ? 'true' : 'false', t3On: S.thick === 3 ? 'true' : 'false', thickErr: thickErr,
      thickReqStyle: 'font-family: var(--font-body, \'Sora\', sans-serif); font-size: 13px; font-weight: 600; color: ' + (thickErr ? '#b3261e' : '#55606a'),
      thickGroupStyle: 'display: flex; gap: 6px; border-radius: 8px; ' + (thickErr ? 'outline: 2px solid #b3261e; outline-offset: 3px' : ''),
      t2Style: (S.thick === 2 ? on : off) + '; min-height: 44px', t3Style: (S.thick === 3 ? on : off) + '; min-height: 44px',
      pickT2: function () { self.setState({ thick: 2, size: '2x' + S.size.split('x')[1] }); },
      pickT3: function () { self.setState({ thick: 3, size: '3x' + S.size.split('x')[1] }); },
      lenFt: S.lenFt, lenIn: S.lenIn, widFt: S.widFt, widIn: S.widIn, use: S.use, wet: wet,
      isGap: S.opt === 'gap', isBoard: S.opt === 'board', recText: recText,
      gapStyle: S.opt === 'gap' ? on : off, boardStyle: S.opt === 'board' ? on : off,
      pickGap: function () { self.setState({ opt: 'gap' }); },
      pickBoard: function () { self.setState({ opt: 'board', size: activeName }); },
      setLenFt: setter('lenFt'), setLenIn: setter('lenIn'), setWidFt: setter('widFt'), setWidIn: setter('widIn'),
      setUse: function (e) {
        var v = e.target.value;
        if (v === 'ada') self.setState(S.wet ? { use: v } : { use: v, wet: true, wetAuto: true });
        else self.setState(S.wetAuto ? { use: v, wet: false, wetAuto: false, adaEx: false, ada60: false } : { use: v, adaEx: false, ada60: false });
      },
      // checking the 60" (5') minimum sets a narrower width to 5'-0"
      toggleAda60: function () { var o = { ada60: !S.ada60 }; if (o.ada60 && (+S.widFt || 0) * 12 + (+S.widIn || 0) < 60) { o.widFt = 5; o.widIn = 0; } self.setState(o); }, ada60: !!S.ada60,
      toggleAdaEx: function () { self.setState({ adaEx: !S.adaEx }); },
      notRecLabel: S.mode === 'mill' ? 'Not recommended for cross-decking purchased from sawmills' : 'Not recommended for cross-decking purchased from hardware stores',
      isAda: S.use === 'ada', isAmtb: S.use === 'amtb', adaEx: !!S.adaEx,
      isFtIn: S.units !== 'in', isIn: S.units === 'in', ftinOn: S.units !== 'in' ? 'true' : 'false', inOn: S.units === 'in' ? 'true' : 'false',
      ftinStyle: 'min-height: 30px; padding: 0 12px; border: 0; border-radius: 0; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; ' + (S.units !== 'in' ? 'background: #2f5d3a; color: #fff;' : 'background: #fff; color: #2b3238;'), inStyle: 'min-height: 30px; padding: 0 12px; border: 0; border-radius: 0; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; ' + (S.units === 'in' ? 'background: #2f5d3a; color: #fff;' : 'background: #fff; color: #2b3238;'),
      pickFtIn: function () { self.setState({ units: 'ftin' }); }, pickIn: function () { self.setState({ units: 'in' }); },
      lenTot: noLength ? '' : Math.round(((+S.lenFt || 0) * 12 + (+S.lenIn || 0)) * 100) / 100, widTot: noWidth ? '' : Math.round(((+S.widFt || 0) * 12 + (+S.widIn || 0)) * 100) / 100,
      lenErr: noLength && !!S.tried, widErr: noWidth && !!S.tried,
      lenReqStyle: 'font-family: var(--font-body, \'Sora\', sans-serif); font-size: 13px; font-weight: 600; color: ' + (noLength && S.tried ? '#b3261e' : '#55606a'),
      widReqStyle: 'font-family: var(--font-body, \'Sora\', sans-serif); font-size: 13px; font-weight: 600; color: ' + (noWidth && S.tried ? '#b3261e' : '#55606a'),
      setLenTot: totSetter('lenFt', 'lenIn'), setWidTot: totSetter('widFt', 'widIn'),
      // expanded drawing: full-window view that scrolls; zoom widens the drawing
      zoomOpen: !!S.zoomOpen, zoomPct: Math.round((S.zoom || 1) * 100) + '%',
      rotTitle: S.rot ? 'Rotate back' : 'Rotate view', rotIconStyle: S.rot ? 'transform: scaleX(-1)' : '',
      lumberHelp: !!S.lumberHelp, openLumberHelp: function () { self.setState({ lumberHelp: true }); }, closeLumberHelp: function () { self.setState({ lumberHelp: false }); },
      closeLumberBackdrop: function (e) { if (e && e.target === e.currentTarget) self.setState({ lumberHelp: false }); },
      toggleRot: function () { self.setState({ rot: !S.rot }); }, rotOn: S.rot ? 'true' : 'false',
      zp: zv('plan'), zs: zv('side'), sv: sv, planDims: planDims,
      zPointerDown: self.zPointerDown, zPointerMove: self.zPointerMove, zPointerUp: self.zPointerUp,
      zoomBtn: 'width: 44px; height: 44px; border-radius: 6px; font: inherit; font-size: 22px; font-weight: 700; line-height: 1; cursor: pointer',
      zoomBtnWide: 'height: 44px; padding: 0 14px; border-radius: 6px; font: inherit; font-weight: 600; cursor: pointer',
      closeZoom: function () { self.setState({ zoomOpen: false, zoom: 1 }); },
      zoomIn: function () { self.zoomStep(1); },
      zoomOut: function () { self.zoomStep(-1); },
      zoomFit: function () { self._pending = { left: 0, top: 0 }; self.setState({ zoom: 1 }); },
      // email this plan (hidden until the email service is live; nothing is sent yet)
      projName: S.projName || '', email: S.email || '', optIn: !!S.optIn,
      hasProj: !!(S.projName || '').trim(), projTitle: (S.projName || '').trim(),
      setProjName: function (e) { self.setState({ projName: e.target.value }); },
      setEmail: function (e) { self.setState({ email: e.target.value, sent: '', sendErr: '' }); },
      toggleOptIn: function () { self.setState({ optIn: !S.optIn, sent: '' }); },
      nameErr: hasLinkOrCode(S.projName || ''),
      emailErr: !!S.emailTried && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((S.email || '').trim()),
      emailStyle: 'width: 100%; min-height: 52px; padding: 0 12px; border-radius: 6px; box-sizing: border-box; font: inherit; font-size: 16px; background: #fff; ' + (S.emailTried && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((S.email || '').trim()) ? 'border: 2px solid #b3261e' : 'border: 1px solid #2b3238'),
      agree: !!S.agree, agreeErr: !!S.emailTried && !S.agree,
      toggleAgree: function () { self.setState({ agree: !S.agree, sent: '' }); },
      agreeStyle: 'display: flex; gap: 10px; align-items: flex-start; margin-top: 12px; cursor: pointer',
      agreeReqStyle: 'font-weight: 600; font-size: 13px; color: ' + (S.emailTried && !S.agree ? '#b3261e' : '#55606a'),
      sentMsg: !!S.sent, sentText: S.sent || '',
      sendPdf: function () {
        var em = (S.email || '').trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em) || !S.agree) { self.setState({ emailTried: true, sent: '' }); return; }
        if (hasLinkOrCode(S.projName || '')) { self.setState({ sent: '' }); var nw = document.getElementById('name-warn'); if (nw) scrollToEl(nw, 'center'); return; }
        if (S.sending) return;
        var state = {};
        for (var k of Object.keys(PRINT_KEYS)) if (k !== 'projName' && S[k] !== undefined) state[k] = S[k];
        var snap = self._usage, optIn = !!S.optIn;
        self.setState({ emailTried: false, sent: '', sendErr: '', sending: true });
        getAppCheckToken()
          .then(function (appCheck) { return fetch(SEND_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: em, projName: (S.projName || '').trim(), optIn: optIn, agree: true, website: S.website || '', state: state, appCheck: appCheck }) }); })
          .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
          .then(function (d) {
            if (!d.ok) { self.setState({ sending: false, sendErr: SEND_ERRORS[d.error] || SEND_FAILED }); return; }
            usageLog.event('pdf', snap);
            if (d.signedUp) usageLog.event('signup', snap);
            self.setState({ sending: false, sent: 'Sent. Check ' + em + ' for the PDF and images. It can take a few minutes.' + (d.signedUp ? ' You\'ve also signed up for the Storm Report, my personal newsletter. Watch for it in your inbox.' : '') });
          })
          .catch(function () { self.setState({ sending: false, sendErr: SEND_FAILED }); });
      },
      sending: !!S.sending, sendLabel: S.sending ? 'Sending...' : 'Email me the PDF',
      sendErrMsg: !!S.sendErr, sendErrText: S.sendErr || '',
      website: S.website || '', setWebsite: function (e) { self.setState({ website: e.target.value }); },
      toggleStr: function () { self.setState({ showStr: !S.showStr }); }, showStr: !!S.showStr,
      toggleWet: function () { self.setState({ wet: !S.wet, wetAuto: false }); },
      calculate: function () {
        if (!S.use || blocked) { self.setState({ tried: true }); if (S.use && adaNarrow) { var aw = document.getElementById('ada-width-warn'); if (aw) scrollToEl(aw, 'center'); var wf = document.querySelector('input[aria-label^="Width"]'); if (wf) wf.focus({ preventScroll: true }); return; } if (S.use && tooWide) { var mw = document.getElementById('max-width-warn'); if (mw) scrollToEl(mw, 'center'); return; } if (S.use && tooLong) { var ml = document.getElementById('max-length-warn'); if (ml) scrollToEl(ml, 'center'); return; } if (S.use && needThick) { var tg = document.getElementById('thick-group'); if (tg) scrollToEl(tg, 'center'); return; } if (S.use && (noLength || noWidth)) { var lf = document.querySelector('input[aria-label^="' + (noLength ? 'Length' : 'Width') + '"]'); if (lf) { scrollToEl(lf, 'center'); lf.focus({ preventScroll: true }); } return; } if (S.use) return; var sel = document.querySelector('#inputs select'); if (sel) sel.focus(); return; }
        self.setState({ calcs: (S.calcs || 0) + 1, shown: true }); // one counted calculation
        usageLog.calculate(self._usage);
        var el = document.getElementById('results'); if (el) scrollToEl(el, 'start');
      },
      reset: function () {
        usageLog.reset();
        self.setState({ mode: 'store', lenFt: '', lenIn: '', widFt: '', widIn: '', use: '', size: '2x6', opt: 'gap', wet: false, stocks: [8, 10, 12, 16], custom: false, tried: false, shown: false, wetAuto: false, adaEx: false, ada60: false, showStr: true, rot: false, thick: 0, projName: '', email: '', optIn: false, agree: false, sent: '', emailTried: false, sendErr: '', website: '' });
        var el = document.getElementById('inputs'); if (el) scrollToEl(el, 'start');
      },
      goEmail: function () {
        // Scroll slowly to the email box so people see the results on the way down.
        var box = document.getElementById('email-box'); if (!box) return;
        var field = box.querySelector('input[type=email]');
        var done = function () { if (field) field.focus({ preventScroll: true }); };
        var start = window.pageYOffset, end = Math.max(0, start + box.getBoundingClientRect().top - 24), dist = end - start;
        if (window.TrailTools && window.TrailTools.hostSized()) {
          var hostMs = Math.min(2600, Math.max(900, Math.abs(dist) * 0.6));
          window.TrailTools.scrollToY(start + box.getBoundingClientRect().top, { block: 'start', ms: hostMs });
          setTimeout(done, hostMs + 100);
          return;
        }
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { window.scrollTo(0, end); done(); return; }
        var ms = Math.min(2600, Math.max(900, Math.abs(dist) * 0.6)), t0 = null, stop = false;
        var cancel = function () { stop = true; };
        ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (e) { window.addEventListener(e, cancel, { once: true, passive: true }); });
        var step = function (t) {
          if (stop) return;
          if (t0 === null) t0 = t;
          var k = Math.min(1, (t - t0) / ms), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          window.scrollTo(0, start + dist * e);
          if (k < 1) requestAnimationFrame(step); else done();
        };
        requestAnimationFrame(step);
      },
      backToInputs: function () { var el = document.getElementById('inputs'); if (el) scrollToEl(el, 'start'); },
      uses: USES, hasUse: hasUse && !blocked && !!S.shown, needUse: !(hasUse && !blocked && S.shown),
      tooWide: tooWide, tooLong: tooLong,
      adaWidRole: adaNarrow ? 'alert' : 'note',
      hasMinW: minW > 0,
      adaWidText: S.use === 'amtb'
        ? (adaNarrow ? 'Adaptive MTB bridges need at least 42" of width (Vermont Trails and Greenways Council). Change the width or the trail use to continue.' : 'Adaptive MTB bridges need at least 42" of width. 48" or more is preferred, and wider on curved bridges or where there are drop-offs (Vermont Trails and Greenways Council, KASA). Add curbing where the bridge has side exposure.')
        : S.ada60 ? (adaNarrow ? 'You chose the recommended 60" (5\') clear width (ABA advisory 1017.4). Change the width, uncheck the 60" option, or change the trail use to continue.' : 'Using the recommended 60" (5\') clear width (ABA advisory 1017.4). Clear width is measured between railings or curbs, so the deck may need to be wider.')
        : (adaNarrow ? 'ADA trail bridges need at least 3\' (36") of clear width (FSTAG 7.4.2, ABA 1017.3). Change the width or the trail use to continue.' : 'ADA trail bridges need at least 3\' (36") of clear width (FSTAG 7.4.2, ABA 1017.3). Clear width is measured between railings or curbs, so the deck may need to be wider.'),
      adaWidStyle: adaNarrow ? 'display: block; font-size: 14px; font-weight: 600; color: #8a1c14; background: #fdecea; border-left: 4px solid #b3261e; border-radius: 4px; padding: 8px 10px' : 'font-size: 13px; color: #55606a',
      useNote: hasUse ? use.note + ' Target gap ' + self.frac(use.min) + ' to ' + self.frac(use.max) + '.' : (showErr ? 'Choose a trail use to see results. It sets the gap range.' : 'The trail use sets the gap range.'),
      reqStyle: 'font-family: var(--font-body, \'Sora\', sans-serif); font-size: 13px; font-weight: 600; color: ' + (showErr ? '#b3261e' : '#55606a'),
      useNoteStyle: hasUse ? 'display: block; margin-top: 6px; font-size: 14px; font-weight: 600; line-height: 1.45; color: #1f3f27; background: #eef3e8; border-left: 4px solid #2f5d3a; border-radius: 4px; padding: 8px 10px' : !showErr ? 'font-size: 13px; color: #55606a' : 'display: block; margin-top: 6px; font-size: 14px; font-weight: 600; color: #8a1c14; background: #fdecea; border-left: 4px solid #b3261e; border-radius: 4px; padding: 8px 10px',
      useSelStyle: 'min-height: 52px; padding: 0 10px; border-radius: 6px; background: #fff; ' + (hasUse ? 'border: 1px solid #2b3238; color: #2b3238' : showErr ? 'border: 2px solid #b3261e; color: #55606a' : 'border: 1px solid #2b3238; color: #55606a'),
      sizeRows: sizeRows, recRows: recRows, notRecRows: notRecRows, stockRows: stockRows, has14: !noLen && STOCKS.indexOf(14) >= 0, has16: !noLen && STOCKS.indexOf(16) >= 0, noLen: noLen, adaNoteStyle: S.use === 'ada' ? 'background: #FFE95C; color: #2b3238; font-weight: 600; padding: 1px 4px; border-radius: 3px' : '', isMill: S.mode === 'mill', isStore: S.mode === 'store', custom: !!S.custom, toggleCustom: function () { self.setState({ custom: !S.custom }); },
      r: {
        count: r.n, sizeLabel: sz.name + ' (' + self.frac(sz.w) + ' wide)', gapFrac: gapLbl,
        dryNote: wet ? 'about ' + self.frac(spacer + shrink) + ' once dry' : 'no shrinkage allowance',
        cuts: buy ? buy.cuts : '-', cutNote: (customCut ? 'boards arrive cut to length' : 'crosscuts to ' + self.frac(boardLen)) + (rip ? (rip.both ? ', plus 2 rips' : ', plus 1 rip') : ''), buy: buyTxt, waste: wasteTxt
      },
      isBoardMode: S.opt === 'board',
      ripHead: rip ? (rip.both ? 'Rip the first and last boards to ' : 'Rip the last board to ') + self.frac(rip.x) + ' wide.' : r.fits ? 'No ripping needed.' : 'No rip works here.',
      ripText: rip ? rip.full + ' full-width ' + sz.name + ' boards plus ' + (rip.both ? '2 boards' : '1 board') + ' ripped to ' + self.frac(rip.x) + ', all with ' + self.frac(rip.g) + ' gaps. ' + (rip.both ? 'A single ripped board would be under half a board wide, so the cut is split between both ends. ' : '') + 'Ripped boards are shaded green in the plan.' : r.fits ? r.n + ' full-width ' + sz.name + ' boards fit the gap range evenly.' : 'Any ripped board would be narrower than ' + self.frac(minRip) + ' at this gap range. Try another board width or length.',
      rs: rs,
      hasWarn: warns.length > 0, warn: warns.join(' '),
      d: d,
      printDate: PRINT ? new Date().toLocaleDateString('en-US', { timeZone: 'America/New_York', month: 'long', day: 'numeric', year: 'numeric' }) : '',
      emailOn: EMAIL_ENABLED
    };
  }
}

// Print mode (?print=1): the email service opens the page this way to make the
// PDF and drawing images. The calculator's settings arrive in the URL hash.
const PRINT_KEYS = {
  mode: ['store', 'mill'], use: ['multi', 'ada', 'mtb', 'amtb', 'debris'], opt: ['gap', 'board'], units: ['ftin', 'in'],
  lenFt: 'num', lenIn: 'num', widFt: 'num', widIn: 'num', size: 'size', thick: [0, 2, 3], stocks: 'stocks',
  wet: 'bool', custom: 'bool', adaEx: 'bool', ada60: 'bool', showStr: 'bool', rot: 'bool', projName: 'text'
};

export function cleanPrintState(raw) {
  const out = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const k of Object.keys(PRINT_KEYS)) {
    const rule = PRINT_KEYS[k], v = raw[k];
    if (v === undefined) continue;
    if (Array.isArray(rule)) { if (rule.indexOf(v) >= 0) out[k] = v; }
    else if (rule === 'num') { if (v === '' || (typeof v !== 'boolean' && isFinite(+v) && +v >= 0 && +v <= 10000)) out[k] = v === '' ? '' : String(+v); }
    else if (rule === 'bool') out[k] = v === true;
    else if (rule === 'size') { if (typeof v === 'string' && /^[23]x(4|6|8|10|12)$/.test(v)) out[k] = v; }
    else if (rule === 'stocks') { if (Array.isArray(v)) out[k] = v.filter((x) => [8, 10, 12, 14, 16].indexOf(x) >= 0); }
    else if (rule === 'text') { if (typeof v === 'string') out[k] = v.slice(0, 80); }
  }
  return out;
}

const PRINT = /[?&]print=1\b/.test(location.search);

class PrintCalculator extends Calculator {
  constructor(p) {
    super(p);
    let raw = null;
    try { raw = JSON.parse(decodeURIComponent(location.hash.slice(1))); } catch (e) { raw = null; }
    Object.assign(this.state, cleanPrintState(raw), { shown: true, tried: true });
  }
  componentDidMount() {
    super.componentDidMount();
    document.fonts.ready.then(() => { window.__pdfReady = true; });
  }
}

if (PRINT) document.documentElement.classList.add('is-print');
else if (EMAIL_ENABLED) warmUp();

fetch('template.html')
  .then((r) => { if (!r.ok) throw new Error('template ' + r.status); return r.text(); })
  .then((src) => mount(PRINT ? PrintCalculator : Calculator, src, document.getElementById('app')))
  .catch((err) => {
    document.getElementById('app').innerHTML = '<p style="padding:24px">The calculator could not load. Refresh the page to try again.</p>';
    console.error(err);
  });
