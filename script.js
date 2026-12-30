document.getElementById("year")?.append(String(new Date().getFullYear()));

const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
toggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.textContent = isOpen ? "✕" : "☰";
});
navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
  if (toggle) toggle.textContent = "☰";
}));


const projects = {
  eventhive: {
    title: "EventHive",

    subtitle: "An event management application with authentication, authorization, and booking functionality.",

    description:
      "EventHive is an event management application built with Node.js, Express.js, TypeScript, and PostgreSQL. It provides user authentication using JWT and role-based access control to manage access to different functionalities. The application includes event and booking-related functionality, supported by a relational PostgreSQL database.",

    challenges:
      "One of the main challenges was understanding how authentication and authorization work together in a backend application. Implementing JWT-based authentication, protecting routes with middleware, managing user roles, and designing relationships between database tables helped strengthen my understanding of backend architecture and REST API development.",

    future:
      "Improve automated test coverage, introduce more advanced event search and filtering, strengthen input validation and error handling, and expand the application with additional event management features.",

    stack: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "JWT",
      "REST API"
    ],

    live: "https://eventhive-bhi4.onrender.com/",
    github: "https://github.com/segfaulted11/EventHive",
    note: "Explore the live application or view the source code on GitHub."
  },

  keenkeeper: {
    title: "KeenKeeper",

    subtitle: "A friendship management application designed to help users maintain meaningful connections.",

    description:
      "KeenKeeper is a friendship management web application built with Next.js and React. It allows users to browse friend profiles, view contact information and relationship goals, and keep track of their interactions. Users can log activities such as calls, texts, and video calls, view their activity history through a timeline, and explore communication patterns through an analytics dashboard.",

    challenges:
      "One of the interesting challenges was managing application state across different components while keeping interaction records and friend information consistent. React Context API helped manage shared state, while Local Storage allowed application data to persist between browser sessions. Building the analytics dashboard also provided experience working with data visualization using Recharts.",

    future:
      "Integrate a backend and database for persistent, account-based data storage, introduce user authentication, improve interaction reminders, and expand the analytics dashboard with more detailed friendship insights.",

    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "DaisyUI",
      "Recharts",
      "React Context API",
      "Local Storage"
    ],

    live: "https://new-keen-keeper.vercel.app/",
    github: "https://github.com/segfaulted11/Keen-Keeper-A-7-",
    note: "Explore the deployed application or check out the source code on GitHub."
  }
};


const params = new URLSearchParams(window.location.search);
const project = projects[params.get("id")] || projects.eventhive;
const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
if (document.getElementById("project-title")) {
  document.title = `${project.title} | Seg`;
  setText("project-title", project.title);
  setText("project-subtitle", project.subtitle);
  setText("project-description", project.description);
  setText("project-challenges", project.challenges);
  setText("project-future", project.future);
  const banner = document.getElementById("detail-banner");
  if (banner) banner.textContent = project.title;
  const stack = document.getElementById("project-stack");
  project.stack.forEach(item => { const tag = document.createElement("span"); tag.textContent = item; stack.append(tag); });
  const live = document.getElementById("live-link");
  const github = document.getElementById("github-link");
  live.href = project.live; github.href = project.github;
  setText("link-note", project.note);
  [live, github].forEach(link => {
    if (link.getAttribute("href") === "#") {
      link.addEventListener("click", event => { event.preventDefault(); alert("Replace this placeholder with your real project URL."); });
    }
  });
}