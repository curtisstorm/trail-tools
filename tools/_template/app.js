// Example tool logic: load a GeoJSON file and list each trail segment's length.
// Replace this with your tool's own code.

(function () {
  var statusEl = document.getElementById("status");
  var listEl = document.getElementById("segment-list");

  fetch("data/example.geojson")
    .then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    })
    .then(function (geojson) {
      var totalMiles = 0;
      geojson.features.forEach(function (feature) {
        var miles = feature.properties.length_mi || 0;
        totalMiles += miles;
        var li = document.createElement("li");
        li.textContent = feature.properties.name + ": " + miles.toFixed(1) + " mi (" + feature.properties.status + ")";
        listEl.appendChild(li);
      });
      statusEl.textContent = geojson.features.length + " segments, " + totalMiles.toFixed(1) + " miles total.";
    })
    .catch(function (error) {
      statusEl.textContent = "Could not load the data file (" + error.message + "). If you opened this page straight from your computer, run a local server instead (see CONTRIBUTING.md).";
    });
})();
