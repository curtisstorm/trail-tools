// Template runtime for the calculator.
// Parses template.html once into a tree, then renders it with Preact on every
// state change. Supported template syntax:
//   {{ path.to.value }}          text or attribute value
//   <sc-if value="{{ x }}">      renders children when x is truthy
//   <sc-for list="{{ xs }}" as="x">  renders children once per item
// Attributes starting with "hint-" are ignored.
import { h, Component, render, options } from './vendor/preact.module.js';

options.debounceRendering = (cb) => cb();

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const NO_TEXT = new Set(['table', 'thead', 'tbody', 'tfoot', 'tr', 'select', 'ul', 'ol', 'dl', 'svg', 'defs', 'pattern', 'g']);
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', minus: '\u2212', times: '\u00d7', middot: '\u00b7', deg: '\u00b0', hellip: '\u2026', ndash: '\u2013', rsquo: '\u2019', lsquo: '\u2018', rdquo: '\u201d', ldquo: '\u201c', frac12: '\u00bd', plusmn: '\u00b1', le: '\u2264', ge: '\u2265', larr: '\u2190', rarr: '\u2192', uarr: '\u2191', darr: '\u2193', copy: '\u00a9', prime: '\u2032', Prime: '\u2033' };

function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    if (e in ENTITIES) return ENTITIES[e];
    throw new Error('Unknown entity ' + m);
  });
}

// Splits "a {{ b }} c" into parts. A part is a string or { path: [...] }.
function parseHoles(s) {
  const parts = [];
  const re = /\{\{\s*([\w.$]+)\s*\}\}/g;
  let last = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > last) parts.push(decode(s.slice(last, m.index)));
    parts.push({ path: m[1].split('.') });
    last = re.lastIndex;
  }
  if (last < s.length) parts.push(decode(s.slice(last)));
  return parts;
}

export function parseTemplate(src) {
  const root = { tag: '#root', attrs: [], children: [] };
  const stack = [root];
  let i = 0;
  const top = () => stack[stack.length - 1];
  while (i < src.length) {
    if (src.startsWith('<!--', i)) {
      const end = src.indexOf('-->', i);
      i = end < 0 ? src.length : end + 3;
    } else if (src.startsWith('</', i)) {
      const end = src.indexOf('>', i);
      const tag = src.slice(i + 2, end).trim();
      while (stack.length > 1 && top().tag !== tag) stack.pop();
      if (stack.length > 1) stack.pop();
      i = end + 1;
    } else if (src[i] === '<' && /[a-zA-Z]/.test(src[i + 1] || '')) {
      const m = /^<([a-zA-Z][\w-]*)/.exec(src.slice(i, i + 64));
      const node = { tag: m[1], attrs: [], children: [] };
      i += m[0].length;
      const attrRe = /\s*(?:([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?)?/y;
      let selfClose = false;
      for (;;) {
        attrRe.lastIndex = i;
        const a = attrRe.exec(src);
        i = attrRe.lastIndex;
        if (a && a[1] && !a[1].startsWith('hint-')) {
          const raw = a[2] ?? a[3] ?? a[4];
          node.attrs.push({ name: a[1], parts: raw === undefined ? [{ bool: true }] : parseHoles(raw) });
        }
        if (src[i] === '>') { i++; break; }
        if (src.startsWith('/>', i)) { i += 2; selfClose = true; break; }
        if (!a || !a[1]) throw new Error('Template parse error near ' + src.slice(i, i + 40));
      }
      top().children.push(node);
      if (!selfClose && !VOID.has(node.tag.toLowerCase())) stack.push(node);
    } else {
      let end = src.indexOf('<', i + 1);
      if (end < 0) end = src.length;
      const text = src.slice(i, end);
      i = end;
      if (/^\s*$/.test(text)) {
        if (!NO_TEXT.has(top().tag) && text.length) top().children.push({ text: [' '] });
      } else {
        top().children.push({ text: parseHoles(text.replace(/\s+/g, ' ')) });
      }
    }
  }
  return root;
}

function lookup(scope, path) {
  let v = scope;
  for (const k of path) {
    if (v == null) return undefined;
    v = v[k];
  }
  return v;
}

function value(parts, scope) {
  if (parts.length === 1 && parts[0].bool) return true;
  if (parts.length === 1 && typeof parts[0] !== 'string') return lookup(scope, parts[0].path);
  let s = '';
  for (const p of parts) {
    if (typeof p === 'string') s += p;
    else { const v = lookup(scope, p.path); if (v != null && v !== false) s += v; }
  }
  return s;
}

const TEXT_INPUTS = new Set(['text', 'number', 'email', 'search', 'tel', 'url', 'password', '']);

function renderNodes(nodes, scope, out) {
  for (const n of nodes) {
    if (n.text) {
      const v = value(n.text, scope);
      if (v != null && v !== false && v !== '') out.push(String(v));
      continue;
    }
    if (n.tag === 'sc-if') {
      const a = n.attrs.find((x) => x.name === 'value');
      if (a && value(a.parts, scope)) renderNodes(n.children, scope, out);
      continue;
    }
    if (n.tag === 'sc-for') {
      const list = value(n.attrs.find((x) => x.name === 'list').parts, scope) || [];
      const as = n.attrs.find((x) => x.name === 'as').parts[0];
      list.forEach((item, idx) => {
        const s = Object.create(scope);
        s[as] = item;
        s.$index = idx;
        renderNodes(n.children, s, out);
      });
      continue;
    }
    const props = {};
    const typeAttr = n.attrs.find((x) => x.name === 'type');
    const isTextInput = (n.tag === 'input' && TEXT_INPUTS.has(typeAttr ? String(value(typeAttr.parts, scope)) : '')) || n.tag === 'textarea';
    for (const a of n.attrs) {
      let name = a.name;
      if (name === 'onChange' && isTextInput) name = 'onInput';
      const v = value(a.parts, scope);
      if (v === undefined || v === null) continue;
      props[name] = v;
    }
    const kids = [];
    renderNodes(n.children, scope, kids);
    out.push(h(n.tag, props, ...kids));
  }
}

export function renderTemplate(tree, vals) {
  const out = [];
  renderNodes(tree.children, vals, out);
  return out.length === 1 ? out[0] : h('div', null, ...out);
}

export class DCLogic extends Component {
  render() {
    return renderTemplate(this.constructor.template, this.renderVals());
  }
}

export function mount(ComponentClass, templateSource, el) {
  ComponentClass.template = parseTemplate(templateSource);
  render(h(ComponentClass, null), el);
}
