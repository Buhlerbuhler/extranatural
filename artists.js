/* Extranatural's contributing artists. Add the person's slug and display name
   here, then mark their work links on index.html with data-artist and data-credit.
   The main index is the shared publication, in editorial order. */
(() => {
  const artists = [
    { slug: "adam-buhler", name: "Adam Buhler" },
    { slug: "dana-herron", name: "Dana Herron" },
    { slug: "matthew-broesky", name: "Matthew Broesky" },
    { slug: "dallas-headings", name: "Dallas Headings" }
  ];
  const slug = new URLSearchParams(window.location.search).get("artist");
  const selected = artists.find(artist => artist.slug === slug);
  const collection = document.querySelector("#contents");
  const artistUrl = artist => "index.html?artist=" + encodeURIComponent(artist.slug);
  document.querySelectorAll(".artist-nav").forEach(menu => {
    const links = menu.querySelector(".artist-menu");
    links.replaceChildren();
    const addLink = (label, url, active) => {
      const link = document.createElement("a");
      link.href = url;
      link.textContent = label;
      if (active) link.setAttribute("aria-current", "page");
      links.append(link);
    };
    addLink("All artists", "index.html", !!collection && !selected);
    artists.forEach(artist => addLink(artist.name, artistUrl(artist), !!collection && selected === artist));
    menu.addEventListener("keydown", event => {
      if (event.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });
    document.addEventListener("click", event => {
      if (!menu.contains(event.target)) menu.open = false;
    });
  });
  if (!collection || !selected) return;
  document.title = selected.name + " | Extranatural";
  const works = [...collection.querySelectorAll(".work")];
  const visible = works.filter(work => work.dataset.artist === selected.slug);
  works.forEach(work => { work.hidden = !visible.includes(work); });
  document.getElementById("works-title").textContent = "Works by " + selected.name;
  const cover = document.querySelector(".cover");
  const context = document.getElementById("artist-context");
  context.textContent = selected.name + " / Artist";
  context.hidden = false;
  const featured = visible.find(work => work.getAttribute("href") === cover.getAttribute("href")) || visible[0];
  if (!featured) {
    cover.hidden = true;
    const message = document.createElement("p");
    message.textContent = "No published works yet.";
    collection.append(message);
  } else if (featured.getAttribute("href") !== cover.getAttribute("href")) {
    cover.href = featured.getAttribute("href");
    cover.querySelector("h2").textContent = featured.querySelector(".work-title").textContent;
    const type = featured.querySelector(".work-type").textContent;
    document.getElementById("feature-credit").textContent = type + " / " + featured.dataset.credit;
    cover.querySelector(".read").textContent = "View work";
    const image = featured.dataset.cover || featured.querySelector("img")?.getAttribute("src");
    if (image) {
      cover.style.setProperty("--feature-image", "url(" + JSON.stringify(image) + ")");
      cover.classList.add("feature-custom");
      if (featured.dataset.coverCrop === "top") cover.classList.add("feature-crop");
    } else {
      cover.classList.add("feature-no-image");
    }
    if (featured.dataset.coverPosition) cover.style.backgroundPosition = featured.dataset.coverPosition;
  }
})();
