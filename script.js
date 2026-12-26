// Add your projects here. Copy a block to add another one.
const projects = [
  {
    name: "Project One",
    description: "What it does, what you used, and what you learned.",
    live: "https://example.com",
    code: "https://github.com/your-username/project-one",
  },
  {
    name: "Project Two",
    description: "What it does, what you used, and what you learned.",
    live: "",
    code: "https://github.com/your-username/project-two",
  },
];

// Build one card for each project
const list = document.getElementById("project-list");

for (const project of projects) {
  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h3");
  title.textContent = project.name;

  const text = document.createElement("p");
  text.textContent = project.description;

  card.append(title, text);
  addLink(card, "Live site", project.live);
  addLink(card, "Code", project.code);
  list.append(card);
}

// Only adds a link if there is a URL
function addLink(card, label, url) {
  if (!url) return;
  const link = document.createElement("a");
  link.href = url;
  link.textContent = label;
  card.append(link);
}

// Day / night button
const toggle = document.getElementById("night-toggle");

toggle.addEventListener("click", () => {
  const isNight = document.body.classList.toggle("night");
  toggle.textContent = isNight ? "Day" : "Night";
});
