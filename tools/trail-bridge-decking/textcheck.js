// The project name goes into an email that can be sent to anyone, so it may not
// carry links or code. The email function applies the same rules (textcheck.js in
// the private trail-tools-server repo); this copy is for the message by the box.
const BLOCKED = [
  /[<>{}`]/, // HTML and template code
  /\$\(|\[\[|<%|%>/, // shell and template code
  /[a-z][a-z0-9+.-]*:\s*\/\s*\//i, // http://, ftp:// ...
  /\b(javascript|vbscript|mailto)\s*:/i,
  /\bwww\d?\s*\./i,
  /[a-z0-9-]\.[a-z]{2,}(:\d|[/?#])/i, // site.com/page
  /\S@\S+\.\S/, // email addresses
  /\b\d{1,3}(\.\d{1,3}){3}\b/ // 192.0.2.1
];

// "Mt.Hood" and "St.Croix" are place names, not web addresses.
const ABBREVIATIONS = ['mt', 'mtn', 'st', 'ft', 'pt', 'no', 'dr', 'rd', 'ave', 'hwy', 'jr', 'sr', 'vs'];

// Mail apps turn a bare site.com into a link, so it counts as one.
function hasSiteName(text) {
  return (text.match(/[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+/gu) || []).some((word) => {
    const parts = word.split('.');
    if (parts.length === 2 && ABBREVIATIONS.includes(parts[0].toLowerCase())) return false;
    return parts.some((p, i) => i > 0 && parts[i - 1].length > 1 && /^\p{L}{2}/u.test(p));
  });
}

// Invisible characters and look-alike dots could hide a link from the rules above.
function visible(value) {
  return String(value).normalize('NFKC').replace(/\u3002/g, '.').replace(/[\p{Cf}\p{Cc}]/gu, (c) => (/\s/.test(c) ? ' ' : ''));
}

export function hasLinkOrCode(value) {
  const text = visible(value);
  return BLOCKED.some((rule) => rule.test(text)) || hasSiteName(text);
}
