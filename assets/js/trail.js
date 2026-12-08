// Trail Tools shared script. Every page loads this file.
// Keep it small: anything tool-specific belongs in that tool's folder.

(function () {
  // When the page runs inside an iframe (for example on the WordPress site),
  // add a class so the shared CSS can hide the site header and footer.
  // Adding ?embed=1 to the URL forces the same look for testing.
  var inFrame = false;
  try {
    inFrame = window.self !== window.top;
  } catch (e) {
    inFrame = true;
  }
  if (inFrame || /[?&]embed=1\b/.test(window.location.search)) {
    document.documentElement.classList.add("is-embedded");
  }
})();
