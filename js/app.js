const projects = [
  {
    id: "ecommerce",
    category: "Data Analytics",
    title: "E-commerce Revenue Analysis",
    description: "An analytical case study exploring revenue trends, customer behaviour and product performance.",
    tags: ["Python", "SQL", "Power BI"],
    insight: "Use this space for one verified business insight from your analysis.",
    kind: "analytics",
    github: "https://github.com/shanu-user"
  },
  {
    id: "job-market",
    category: "Data Analytics",
    title: "Job Market Analysis",
    description: "A data analysis project exploring role demand, skills and hiring patterns across job listings.",
    tags: ["Python", "Pandas", "Visualization"],
    insight: "Add the strongest finding from your collected job-posting dataset.",
    kind: "analytics",
    github: "https://github.com/shanu-user"
  },
  {
    id: "translation",
    category: "AI Engineering",
    title: "Hindi Regional Language Translation",
    description: "An NLP experimentation project for Hindi-to-regional-language translation using multilingual models.",
    tags: ["NLP", "Transformers", "Python"],
    insight: "Add verified evaluation results such as BLEU, chrF or human review findings.",
    kind: "ai",
    github: "https://github.com/shanu-user"
  },
  {
    id: "llm-assistant",
    category: "AI Engineering",
    title: "Local LLM Application",
    description: "A local-model application exploring inference, prompt workflows and integration with Python.",
    tags: ["Ollama", "LangChain", "LLMs"],
    insight: "Describe the actual workflow, model and evaluation approach you implemented.",
    kind: "ai",
    github: "https://github.com/shanu-user"
  }
];

const categories = { analytics: "Data Analytics", ai: "AI Engineering" };

const grid = document.getElementById("project-grid");
const filters = document.querySelectorAll(".project-filters button");
let currentFilter = "All";

function renderProjects() {
  grid.innerHTML = "";
  const visible = currentFilter === "All" ? projects : projects.filter(p => p.category === currentFilter);
  visible.forEach((project, index) => {
    const artIcon = project.kind === "ai" ? "&#10031;" : "&#9669;&#65039;";
    const card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML = `
      <div class="project-art ${project.kind}"><span>${artIcon}</span><small>${project.category}</small></div>
      <div class="project-card-body">
        <span class="project-index">CASE STUDY / 0${index + 1}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="skill-tags">${project.tags.map(t => `<span>${t}</span>`).join("")}</div>
        <blockquote>${project.insight}</blockquote>
        <div class="project-links">
          <a href="#project/${project.id}" class="case-link">View case study &#8594;</a>
          <a href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub &#8594;</a>
        </div>
      </div>`;
    grid.appendChild(card);
  });
  wireCaseLinks();
}

function wireCaseLinks() {
  document.querySelectorAll(".case-link").forEach(a => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const id = a.getAttribute("href").replace("#project/", "");
      openProject(id);
    });
  });
}

function openProject(id) {
  const project = projects.find(p => p.id === id) || projects[0];
  document.getElementById("detail-title").textContent = project.title;
  document.getElementById("detail-desc").textContent = project.description;
  document.getElementById("detail-visual-title").textContent = project.title;
  document.getElementById("detail-insight").textContent = project.insight;
  document.getElementById("detail-github").href = project.github;
  const tagsEl = document.getElementById("detail-tags");
  tagsEl.innerHTML = project.tags.map(t => `<span>${t}</span>`).join("");
  const phases = [
    ["01", "Problem framing", "Define the question, intended audience and success criteria."],
    ["02", "Data & exploration", "Collect or load the data, inspect quality and understand patterns."],
    ["03", "Implementation", "Build the analysis, model or application and document key decisions."],
    ["04", "Evaluation", "Validate outputs, review limitations and identify next steps."]
  ];
  document.getElementById("detail-phases").innerHTML = phases.map(p =>
    `<article><small>PHASE ${p[0]}</small><h3>${p[1]}</h3><p>${p[2]}</p></article>`).join("");

  // Hide home sections, show detail
  document.querySelectorAll("section").forEach(s => s.style.display = "none");
  document.getElementById("project-detail").style.display = "block";
  document.querySelector("footer").style.display = "none";
  window.scrollTo(0, 0);
}

function showHome() {
  document.querySelectorAll("section").forEach(s => s.style.display = "");
  document.getElementById("project-detail").style.display = "none";
  document.querySelector("footer").style.display = "";
  window.scrollTo(0, 0);
}

filters.forEach(btn => {
  btn.addEventListener("click", () => {
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.textContent;
    renderProjects();
  });
});

// Hash routing: open project detail on #project/<id>, otherwise home
function onHashChange() {
  if (window.location.hash.startsWith("#project/")) {
    openProject(window.location.hash.replace("#project/", ""));
  } else {
    showHome();
  }
}
window.addEventListener("hashchange", onHashChange);

// initial render
renderProjects();
document.getElementById("year").textContent = new Date().getFullYear();
if (window.location.hash.startsWith("#project/")) {
  openProject(window.location.hash.replace("#project/", ""));
}

/* Profile toggle switch behavior */
(function(){
  const toggle = document.getElementById('profile-toggle');
  const thumb = document.getElementById('toggle-thumb');
  const optAI = document.getElementById('opt-ai');
  const optData = document.getElementById('opt-data');
  if(!toggle) return;

  function setMode(mode){
    toggle.setAttribute('data-mode', mode);
    toggle.setAttribute('aria-checked', mode === 'data');
    optAI.classList.toggle('toggle-active', mode === 'ai');
    optData.classList.toggle('toggle-active', mode === 'data');
  }

  toggle.addEventListener('click', function(){
    const current = toggle.getAttribute('data-mode');
    setMode(current === 'ai' ? 'data' : 'ai');
  });
  setMode('ai');
})();
