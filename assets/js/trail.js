// Trail Tools shared script. Every page loads this file.
// Keep it small: anything tool-specific belongs in that tool's folder.

(function () {
  var search = window.location.search;

  // When the page runs inside an iframe (for example on a WordPress page),
  // add a class so the shared CSS can hide the site header and footer.
  // Adding ?embed=1 to the URL forces the same look for testing.
  var inFrame = false;
  try {
    inFrame = window.self !== window.top;
  } catch (e) {
    inFrame = true;
  }
  var forcedEmbed = /[?&]embed=1\b/.test(search);
  if (inFrame || forcedEmbed) {
    document.documentElement.classList.add("is-embedded");
  }

  // Direct visits to the hosted copy go to the tool's page on curtisstorm.com.
  // Not inside an iframe, not with ?embed=1, and not the ?print=1 page the
  // email function opens to build the PDF.
  var HOME = {
    "/": "https://curtisstorm.com/free-tools/",
    "/index.html": "https://curtisstorm.com/free-tools/",
    "/tools/trail-bridge-decking/": "https://curtisstorm.com/free-tools/trail-bridge-decking-calculator/",
    "/tools/trail-bridge-decking/index.html": "https://curtisstorm.com/free-tools/trail-bridge-decking-calculator/"
  };
  var hosted = /^trail-tools-6dcaa\.(web\.app|firebaseapp\.com)$/.test(window.location.hostname);
  var target = HOME[window.location.pathname];
  if (hosted && target && !inFrame && !forcedEmbed && !/[?&]print=1\b/.test(search)) {
    window.location.replace(target);
    return;
  }

  // Embedded pages tell the host page how tall they are, so the iframe can
  // grow to fit and the page scrolls as one. The host page answers with the
  // part of the iframe that is on screen, so pop-ups open where people are
  // looking. See the embed snippet in each tool's README.
  var root = document.documentElement;
  var hostSeen = false;

  var lastHeight = 0;
  function sendHeight(force) {
    // Measure the page content, not the document: the document is never
    // shorter than the iframe, so it could grow but never shrink back
    // (for example after the window is narrowed and widened again).
    var b = document.body;
    if (!b) return;
    var cs = window.getComputedStyle(b);
    var h = Math.ceil(b.getBoundingClientRect().height + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0));
    if (!force && h === lastHeight) return;
    lastHeight = h;
    window.parent.postMessage({ trailTools: "height", height: h }, "*");
  }

  if (inFrame) {
    window.addEventListener("message", function (e) {
      var d = e.data;
      if (e.source !== window.parent || !d || d.trailTools !== "viewport") return;
      var top = Number(d.top), height = Number(d.height);
      if (!isFinite(top) || !isFinite(height)) return;
      if (!hostSeen) sendHeight(true); // the host page is listening now
      hostSeen = true;
      root.classList.add("is-host-sized");
      root.style.setProperty("--tt-vp-top", Math.max(0, Math.round(top)) + "px");
      root.style.setProperty("--tt-vp-h", Math.max(200, Math.round(height)) + "px");
    });
    var start = function () {
      sendHeight(true);
      if (window.ResizeObserver) {
        var ro = new ResizeObserver(function () { sendHeight(); });
        ro.observe(document.body);
        ro.observe(root);
      }
      // Fonts and late content can change the height without a resize event
      // in some browsers, so check again for a while and after each click.
      var checks = 0;
      var timer = setInterval(function () { sendHeight(); if (++checks > 40) clearInterval(timer); }, 500);
      window.addEventListener("load", function () { sendHeight(true); });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { sendHeight(true); });
      document.addEventListener("click", function () { setTimeout(sendHeight, 50); setTimeout(sendHeight, 600); }, true);
    };
    if (document.body) start();
    else document.addEventListener("DOMContentLoaded", start);
  }

  // Scrolls to a point on the page. Inside a host page that sizes the iframe,
  // the host page does the scrolling. ms: length of a slow scroll (optional).
  // block: "start" or "center". Returns true when the host page was asked.
  window.TrailTools = {
    scrollToY: function (y, opts) {
      opts = opts || {};
      if (inFrame && hostSeen) {
        window.parent.postMessage({ trailTools: "scroll", top: y, height: opts.height || 0, block: opts.block || "start", ms: opts.ms || 0 }, "*");
        return true;
      }
      return false;
    },
    hostSized: function () { return inFrame && hostSeen; }
  };
})();
