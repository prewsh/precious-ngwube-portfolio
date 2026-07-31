const projects = [
  {
    name: "Mungo Park Analytics",
    category: "AI Product · Community Intelligence · SaaS",
    status: "Live Product",
    summary: "A real AI product helping community managers turn WhatsApp conversations into evidence, insight, and action.",
    description:
      "I built Mungo Park after seeing how much useful information lives inside community conversations—and how difficult it is for community managers to turn that information into decisions. The product analyses WhatsApp exports and surfaces participation patterns, important conversations, contributors, questions, sentiment, community health, and recommended actions. I took it from the original problem and product strategy through the workflow, engineering, deployment, and iteration with real users and customers.",
    role: "Founder · Product Designer · AI Product Engineer · Prompt and Workflow Designer",
    tech: "Python · FastAPI · React · TypeScript · Supabase · PostgreSQL · Gemini · DeepSeek · Vercel · Railway",
    outcome: "A live, deployed product with real users, real customers, and a growing body of community intelligence data.",
    principle: "Start with a problem I understand deeply, then combine deterministic analysis with contextual AI.",
    liveUrl: "https://mungopark.io",
    liveLabel: "Visit Mungo Park"
  },
  {
    name: "Smart Exam Impersonator Detector",
    category: "Computer Vision · Academic Research · Education",
    status: "Published Research",
    summary: "A facial-recognition system designed to investigate examination impersonation in Nigerian universities.",
    description:
      "This was my undergraduate Mechatronics Engineering research and one of the first places I explored AI through a real institutional problem. I designed and developed an application that compared a student’s live facial image with stored identity records before examination access. The work also made me think beyond accuracy to privacy, lighting, dataset quality, false matches, institutional processes, and human review.",
    role: "Researcher · Software Developer · System Designer",
    tech: "Python · OpenCV · Flask · Facial Recognition",
    outcome: "A completed working system, tested at approximately 70–90% accuracy under the study conditions and published as an SSRN preprint.",
    principle: "A technical system is only useful when its limitations and human consequences are taken seriously.",
    liveUrl: "https://doi.org/10.2139/ssrn.6734805",
    liveLabel: "Read on SSRN"
  },
  {
    name: "Retrfit",
    category: "B2B SaaS · Field Operations · Client Product",
    status: "Client Product",
    summary: "A field-operations platform for tracking work, collecting evidence, and producing clear compliance reports.",
    description:
      "Retrfit was built for a client managing work completed outside the office. I played a product engineering role across the product, helping translate operational needs into practical workflows for field teams and administrators. The platform supports progress tracking, evidence management, administrative oversight, reporting, and a public-facing company experience.",
    role: "Product Engineer · Requirements and Workflow Designer · Client Delivery Collaborator",
    tech: "Product Engineering · Web Application · Field Workflows · Reporting Systems",
    outcome: "A real client product designed around the daily reality of field teams, evidence collection, and compliance reporting.",
    principle: "Good client products turn complex operational requirements into workflows people can actually follow.",
    liveUrl: "https://retrfit.com",
    liveLabel: "Visit Retrfit"
  },
  {
    name: "Hive Mind Share",
    category: "Knowledge Sharing · Community Product · Experiment",
    status: "Live Prototype",
    summary: "A lightweight product experiment for capturing ideas and making shared knowledge easier to discover.",
    description:
      "Hive Mind Share is a product I built with Lovable to explore how quickly a simple idea can become a usable web experience. It reflects my interest in shared intelligence: knowledge becomes more useful when people can capture it clearly, contribute to it, and make it available to others.",
    role: "Product Builder · Product Thinker · Experience Designer",
    tech: "Lovable · Web Application · Rapid Product Development",
    outcome: "A live, shareable product experiment built and deployed from a focused idea.",
    principle: "Small products are valuable when they make one useful behaviour easier.",
    liveUrl: "https://hive-mind-share.lovable.app",
    liveLabel: "Try Hive Mind Share"
  },
  {
    name: "Multi Time Box",
    category: "Productivity · Focus Tool · Web Application",
    status: "Prototype",
    summary: "A focused web app that uses the Pomodoro technique to help people plan and complete deep-work sessions.",
    description:
      "Multi Time Box came from a practical need: protecting focused work when several tasks are competing for attention. The app helps a user divide work into clear time boxes, run Pomodoro-style focus sessions, and create enough structure to begin instead of overthinking the entire workload.",
    role: "Product Builder · Workflow Designer",
    tech: "HTML · CSS · JavaScript · Browser Timers",
    outcome: "A simple productivity tool built around one repeatable habit: decide, focus, pause, and continue.",
    principle: "A productivity tool should reduce the effort required to start doing the work."
  },
  {
    name: "AI Customer Support Routing Agent",
    category: "AI Agents · Workflow Automation · Developer Education",
    status: "Teaching Project",
    summary: "A controlled AI agent that classifies customer issues and routes them to the right support team.",
    description:
      "I built this agent to teach the difference between an impressive chatbot demo and a controlled production workflow. It receives a customer complaint, identifies the intent, assesses the issue, and routes it to the correct department. The workflow includes structured decisions, escalation rules, human review, and safeguards for sensitive cases.",
    role: "Agent Builder · Workflow Designer · Technical Educator",
    tech: "Python · LangChain · LangGraph · Large Language Models · Structured Outputs",
    outcome: "A practical teaching system for explaining routing, governance, escalation, and human oversight in agent workflows.",
    principle: "An agent becomes trustworthy when its decisions, permissions, and escalation paths are explicit."
  }
];

const featuredProjects = document.querySelector("#featured-projects");
const projectDialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");
const dialogClose = document.querySelector(".dialog-close");

function renderProjects() {
  featuredProjects.innerHTML = projects
    .map(
      (project, index) => `
        <article class="project-card reveal">
          <div class="project-main">
            <p class="project-kicker"><span>${project.status}</span><span>${project.category}</span></p>
            <h3>${project.name}</h3>
            <p>${project.summary}</p>
          </div>
          <div class="project-side">
            <p class="project-tech">${project.tech}</p>
            <button class="project-button" type="button" data-project="${index}">View case study ↗</button>
          </div>
        </article>
      `
    )
    .join("");
}

function openProject(index) {
  const project = projects[index];
  if (!project) return;

  dialogContent.innerHTML = `
    <p class="dialog-kicker">${project.status} · ${project.category}</p>
    <h2 id="dialog-title">${project.name}</h2>
    <p class="dialog-summary">${project.summary}</p>
    <div class="dialog-body">
      <div>
        <p>${project.description}</p>
        <p><strong>Product principle:</strong> ${project.principle}</p>
      </div>
      <dl class="dialog-facts">
        <div><dt>My role</dt><dd>${project.role}</dd></div>
        <div><dt>Technology</dt><dd>${project.tech}</dd></div>
        <div><dt>Outcome</dt><dd>${project.outcome}</dd></div>
      </dl>
    </div>
    ${
      project.liveUrl
        ? `<div class="dialog-actions"><a class="button button-dark" href="${project.liveUrl}" target="_blank" rel="noreferrer">${project.liveLabel} ↗</a></div>`
        : ""
    }
  `;

  projectDialog.showModal();
  document.body.style.overflow = "hidden";
}

function closeProject() {
  projectDialog.close();
  document.body.style.overflow = "";
}

function initialiseRevealObserver() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
  );

  revealItems.forEach((item) => observer.observe(item));
}

renderProjects();
initialiseRevealObserver();

featuredProjects.addEventListener("click", (event) => {
  const button = event.target.closest("[data-project]");
  if (button) openProject(Number(button.dataset.project));
});

dialogClose.addEventListener("click", closeProject);
projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) closeProject();
});
projectDialog.addEventListener("close", () => {
  document.body.style.overflow = "";
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});
