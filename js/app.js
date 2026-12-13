const projects = [
  {
    id: "delivery-promises",
    category: "Data Analytics",
    mode: "data",
    title: "Delivery Promises Analytics",
    description: {
      ai: "An AI-assisted operations analysis that flags sellers where missed delivery promises overlap with poor customer reviews, surfacing a ranked vendor review queue.",
      data: "An end-to-end data analytics project identifying where missed delivery promises overlap with poor customer reviews, providing operations teams with an actionable vendor review queue."
    },
    tags: ["Python", "MySQL", "Power BI", "Apify", "Excel"],
    insight: "Analyzed 2,000 orders with a 42% late delivery rate and found a strong negative correlation (-0.61) between late deliveries and review scores; flagged 25 high-risk sellers.",
    kind: "analytics",
    github: "https://github.com/shanu-user"
  },
  {
    id: "saas-revenue",
    category: "Data Analytics",
    mode: "data",
    title: "SaaS Revenue Intelligence",
    description: {
      ai: "An LLM-augmented competitive pricing pipeline that scrapes competitor pages, benchmarks plans and features, and recommends launch pricing for an AI agent SaaS platform.",
      data: "A pre-launch competitive research pipeline that scrapes competitor pricing with Apify, loads it into PostgreSQL, analyzes it with SQL, and builds an Excel dashboard to recommend launch pricing and feature packaging."
    },
    tags: ["Python", "PostgreSQL", "Apify", "SQL", "Excel"],
    insight: "Built a pricing intelligence pipeline for LangSmith and Vellum with 4 core tables, 6 analytical views, and an Excel dashboard for launch-price recommendations.",
    kind: "analytics",
    github: "https://github.com/shanu-user"
  },
  {
    id: "enterprise-policy-rag",
    category: "AI Engineering",
    mode: "ai",
    title: "Enterprise Policy RAG & Compliance Agent",
    description: {
      ai: "An enterprise-grade RAG and conversational compliance assistant that evaluates operational scenarios against corporate IT security, remote work, and data privacy policies using retrieval-augmented generation.",
      data: "An enterprise RAG compliance agent that retrieves relevant policy clauses from IT security, remote work, and data privacy documents and evaluates operational scenarios against them with traceable citations."
    },
    tags: ["Python", "Streamlit", "scikit-learn", "LangChain", "NVIDIA NIM"],
    insight: "Built a TF-IDF retrieval pipeline over three policy documents (IT security, remote work, data privacy) with an LLM-backed compliance evaluator and Streamlit chat interface, plus deterministic rule-based fallback.",
    kind: "ai",
    github: "https://github.com/shanu-user/Enterprise_Policy_RAG",
    liveUrl: "https://enterprise-rag-policy.streamlit.app/"
  }
];

const categories = { analytics: "Data Analytics", ai: "AI Engineering" };
let currentMode = "ai";
let toggleModeLocked = false;

const skills = {
  ai: [
    {
      symbol: "&#10031;",
      title: "AI & Machine Learning",
      description: "Building and evaluating models, from classical ML to modern language applications.",
      tags: ["LLMs", "Prompt Engineering", "RAG", "LangChain", "Ollama", "Transformers"]
    },
    {
      symbol: "&#10031;",
      title: "AI Engineering & Development",
      description: "Connecting models with applications, data sources and usable interfaces.",
      tags: ["Python APIs", "React", "REST APIs", "Docker"]
    },
    {
      symbol: "&#8985;",
      title: "Data Analytics",
      description: "Exploring, cleaning and communicating data to support better decisions.",
      tags: ["Python", "SQL", "Pandas", "Power BI"]
    },
    {
      symbol: "&#8961;",
      title: "Engineering Workflow",
      description: "Tools for reproducible development and deployment.",
      tags: ["Git", "GitHub", "Linux", "CI/CD"]
    }
  ],
  data: [
    {
      symbol: "&#8985;",
      title: "Data Analytics",
      description: "Exploring, cleaning and communicating data to support better decisions.",
      tags: ["Python", "SQL", "Pandas", "NumPy", "Power BI", "Tableau", "Excel", "Statistics"]
    },
    {
      symbol: "&#9671;",
      title: "Machine Learning",
      description: "Building and evaluating models, from classical ML to modern language applications.",
      tags: ["Scikit-learn", "Model Evaluation", "Feature Engineering", "NLP"]
    },
    {
      symbol: "&#8961;",
      title: "Data Engineering",
      description: "Tools for reproducible development and deployment.",
      tags: ["Git", "GitHub", "Docker", "Linux", "REST APIs", "MongoDB", "MySQL"]
    },
    {
      symbol: "&#10031;",
      title: "AI Fundamentals",
      description: "Connecting models with applications and usable interfaces.",
      tags: ["LLMs", "Prompt Engineering", "Python", "Transformers"]
    }
  ]
};

const grid = document.getElementById("project-grid");
const skillsGrid = document.getElementById("skills-grid");

function renderProjects() {
  grid.innerHTML = "";
  const visible = projects.filter(p => p.mode === currentMode);
  visible.forEach((project, index) => {
    const artIcon = project.kind === "ai" ? "&#10031;" : "&#9669;&#65039;";
    const card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML = `
      <div class="project-art ${project.kind}"><span>${artIcon}</span><small>${project.category}</small></div>
      <div class="project-card-body">
        <span class="project-index">CASE STUDY / 0${index + 1}</span>
        <h3>${project.title}</h3>
        <p>${project.description[currentMode]}</p>
        <div class="skill-tags">${project.tags.map(t => `<span>${t}</span>`).join("")}</div>
        <blockquote>${project.insight}</blockquote>
        <div class="project-links">
          ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">Live URL &#8594;</a>` : ""}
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
  document.getElementById("detail-desc").textContent = project.description[currentMode];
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

function renderSkills() {
  skillsGrid.innerHTML = "";
  const visible = skills[currentMode];
  visible.forEach((skill, index) => {
    const card = document.createElement("article");
    card.className = `skill-card skill-card-${index + 1}`;
    card.innerHTML = `
      <div class="skill-card-head"><span class="skill-symbol">${skill.symbol}</span></div>
      <h3>${skill.title}</h3>
      <p>${skill.description}</p>
      <div class="skill-tags">${skill.tags.map(t => `<span>${t}</span>`).join("")}</div>
    `;
    skillsGrid.appendChild(card);
  });
}

function renderAll() {
  renderProjects();
  renderSkills();
}

// Hash routing: open project detail on #project/<id>, otherwise home
function onHashChange() {
  if (window.location.hash.startsWith("#project/")) {
    openProject(window.location.hash.replace("#project/", ""));
  } else if (!toggleModeLocked) {
    showHome();
  }
}
window.addEventListener("hashchange", onHashChange);

// initial render
renderAll();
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

  const resumeFiles = {
    ai: {
      href: 'assets/Sachin-Nandanwar-AI-Resume.pdf',
      filename: 'Sachin-Nandanwar-AI-Resume.pdf',
      label: 'AI Engineer resume'
    },
    data: {
      href: 'assets/Sachin-Nandanwar-Data-Resume.pdf',
      filename: 'Sachin-Nandanwar-Data-Resume.pdf',
      label: 'Data Analyst resume'
    }
  };

  function setMode(mode){
    toggle.setAttribute('data-mode', mode);
    toggle.setAttribute('aria-checked', mode === 'data');
    optAI.classList.toggle('toggle-active', mode === 'ai');
    optData.classList.toggle('toggle-active', mode === 'data');
    document.body.dataset.mode = mode;
    currentMode = mode;
    const resume = resumeFiles[mode];
    document.querySelectorAll('.resume-download').forEach(link => {
      link.href = resume.href;
      link.download = resume.filename;
    });
    document.getElementById('resume-meta').textContent = `PDF · ${resume.label}`;
    renderAll();
  }

  toggle.addEventListener('click', function(){
    const current = toggle.getAttribute('data-mode');
    setMode(current === 'ai' ? 'data' : 'ai');
  });
  setMode('ai');
})();
