const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navAnchors = [...document.querySelectorAll(".nav-links a")];
const publicationList = document.querySelector("#publication-list");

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

  article.append(year, details, links);
  return article;
}

async function loadPublications() {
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

const sections = [...document.querySelectorAll("main section[id]")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visibleEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visibleEntry) return;
    navAnchors.forEach((anchor) => {
      anchor.classList.toggle("active", anchor.getAttribute("href") === `#${visibleEntry.target.id}`);
    });
  },
  { rootMargin: "-25% 0px -60%", threshold: [0.05, 0.3, 0.6] },
);

sections.forEach((section) => sectionObserver.observe(section));
document.querySelector("#current-year").textContent = new Date().getFullYear();
loadPublications();
