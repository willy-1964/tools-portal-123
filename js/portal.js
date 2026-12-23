// Opens and closes tools inside index.html.
// Each tool is a <section class="view"> whose id matches the card's link,
// for example href="#my-tool" opens id="my-tool". Any other address shows home.
(function () {
  const views = Array.from(document.querySelectorAll(".view"));
  const home = document.getElementById("home");
  const siteTitle = document.title;
  let current = home;

  function show() {
    const id = location.hash.slice(1);
    const next = views.find((view) => view.id === id) || home;
    const previous = current;
    current = next;

    views.forEach((view) => { view.hidden = view !== next; });
    const heading = next.querySelector("h1");
    document.title = next === home ? siteTitle : `${heading.textContent} - ${siteTitle}`;
    if (next === previous) return;

    // Move keyboard focus with the visitor: into the tool when it opens,
    // and back to its card when it closes.
    const card = next === home && home.querySelector(`a[href="#${previous.id}"]`);
    window.scrollTo(0, 0);
    (card || heading).focus();
  }

  window.addEventListener("hashchange", show);
  show();
})();
