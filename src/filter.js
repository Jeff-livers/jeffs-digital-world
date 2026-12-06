// Tag filter buttons on the homepage.
// The chosen tag goes in the address (?tag=web-art), so links like /art can open the page already filtered.

const filters = document.querySelector(".filters");
const buttons = filters.querySelectorAll("button");
const cards = document.querySelectorAll(".post-card");

// Show only the cards with this tag ("" means show everything)
function show(tag) {
  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.tag === tag);
  });
  cards.forEach((card) => {
    card.hidden = tag !== "" && !card.dataset.tags.split(" ").includes(tag);
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const tag = button.dataset.tag;
    show(tag);
    history.replaceState(null, "", tag ? "?tag=" + tag : location.pathname);
  });
});

// Start with the tag from the address, if it matches a button
const startTag = new URLSearchParams(location.search).get("tag") || "";
const known = [...buttons].some((button) => button.dataset.tag === startTag);
show(known ? startTag : "");

filters.hidden = false;
