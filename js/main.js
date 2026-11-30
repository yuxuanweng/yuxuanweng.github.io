const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navAnchors = [...document.querySelectorAll(".nav-links a")];
const inPageNavAnchors = navAnchors.filter((anchor) => anchor.getAttribute("href")?.startsWith("#"));
const publicationList = document.querySelector("#publication-list");
const newsList = document.querySelector("#news-list");

navToggle?.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks?.classList.toggle("open", !isOpen);
});

navAnchors.forEach((anchor) => {
  anchor.addEventListener("click", () => {
    navToggle?.setAttribute("aria-expanded", "false");
    navLinks?.classList.remove("open");
  });
});

function renderAuthors(authors) {
  const container = document.createElement("p");
  container.className = "publication-authors";

  authors.forEach((author, index) => {
    const authorNode = document.createElement(author === "Yuxuan Weng" ? "strong" : "span");
    authorNode.textContent = author;
    container.append(authorNode);

    if (index < authors.length - 1) {
      container.append(document.createTextNode(", "));
    }
  });

  return container;
}

function createPublicationCard(publication) {
  const article = document.createElement("article");
  article.className = "publication-card";

  const year = document.createElement("p");
  year.className = "publication-year";
  year.textContent = publication.year;

  const visual = document.createElement("div");
  visual.className = "publication-visual";

  const createPlaceholder = () => {
    const placeholder = document.createElement("div");
    placeholder.className = "publication-image-placeholder";
    placeholder.textContent = publication.visualLabel || publication.year;
    return placeholder;
  };

  if (publication.image) {
    const image = document.createElement("img");
    image.src = publication.image;
    image.alt = publication.imageAlt || `Research figure for ${publication.title}`;
    image.loading = "lazy";
    image.addEventListener("error", () => visual.replaceChildren(createPlaceholder()), { once: true });
    visual.append(image);
  } else {
    visual.append(createPlaceholder());
  }

  const details = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = publication.title;
  details.append(title, renderAuthors(publication.authors));

  const venue = document.createElement("p");
  venue.className = "publication-venue";
  venue.textContent = publication.venue;
  details.append(venue);

  const links = document.createElement("div");
  links.className = "publication-links";
  publication.links.forEach((link) => {
    const anchor = document.createElement("a");
    anchor.href = link.url;
    anchor.textContent = link.label;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    links.append(anchor);
  });

  article.append(year, visual, details, links);
  return article;
}

function createNewsItem(item) {
  const article = document.createElement("article");
  article.className = "news-item";

  const date = document.createElement("p");
  date.className = "news-date";
  date.textContent = item.date;

  const content = document.createElement("p");
  content.append(document.createTextNode(item.text));
  if (item.link) {
    content.append(document.createTextNode(" "));
    const link = document.createElement("a");
    link.href = item.link.url;
    link.textContent = item.link.label;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    content.append(link);
  }

  article.append(date, content);
  return article;
}

async function loadPublications() {
  if (!publicationList) return;

  try {
    const response = await fetch("data/publications.json");
    if (!response.ok) throw new Error("Publication data could not be loaded.");

    const publications = await response.json();
    publicationList.replaceChildren(...publications.map(createPublicationCard));
  } catch (error) {
    const message = document.createElement("p");
    message.className = "error-message";
    message.textContent = "Open this template through a local server or GitHub Pages to load the publication list.";
    publicationList.replaceChildren(message);
  }
}

async function loadNews() {
  if (!newsList) return;

  try {
    const response = await fetch("data/news.json");
    if (!response.ok) throw new Error("News data could not be loaded.");

    const news = await response.json();
    newsList.replaceChildren(...news.map(createNewsItem));
  } catch (error) {
    const message = document.createElement("p");
    message.className = "error-message";
    message.textContent = "News updates are temporarily unavailable.";
    newsList.replaceChildren(message);
  }
}

const sections = [...document.querySelectorAll("main section[id]")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visibleEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visibleEntry) return;
    inPageNavAnchors.forEach((anchor) => {
      anchor.classList.toggle("active", anchor.getAttribute("href") === `#${visibleEntry.target.id}`);
    });
  },
  { rootMargin: "-25% 0px -60%", threshold: [0.05, 0.3, 0.6] },
);

sections.forEach((section) => sectionObserver.observe(section));
document.querySelector("#current-year")?.replaceChildren(String(new Date().getFullYear()));

async function initCVPage() {
  const card = document.querySelector("#cv-card");
  if (!card) return;

  const source = card.dataset.cvSource;
  const status = document.querySelector("#cv-status");
  const actions = document.querySelector("#cv-actions");
  const viewer = document.querySelector("#cv-viewer");

  try {
    const response = await fetch(source, { method: "HEAD" });
    if (!response.ok) return;

    viewer.data = source;
    viewer.classList.add("ready");
    actions.hidden = false;
    status.textContent = "View the CV below, open it in a new tab, or download the PDF.";
  } catch (error) {
    // Keep the upload instructions visible until the CV file is available.
  }
}

loadPublications();
loadNews();
initCVPage();

