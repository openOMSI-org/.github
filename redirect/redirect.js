// Keep legacy documentation paths, query parameters and hash routes intact.
(() => {
  const destination = "https://openomsi.net" + window.location.pathname
    + window.location.search + window.location.hash;
  document.getElementById("destination").href = destination;
  window.location.replace(destination);
})();
