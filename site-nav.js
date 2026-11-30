(() => {
  const routes = {
    "home": "home.html",
    "why age": "why-age.html",
    "why now": "why-age.html",
    "hub": "hybrid-energy-hub.html",
    "hybrid energy hub": "hybrid-energy-hub.html",
    "configurations": "configurations.html",
    "grassroots": "grassroots.html",
    "impact & growth": "impact-growth.html",
    "build with us": "build-with-us.html",
    "partnerships": "partnerships.html",
    "where we start": "where-we-start.html",
    "contact": "contact.html",
    "operations": "age-logistics.html",
    "logistics": "age-logistics.html",
    "depot overview": "cooperative-depot.html",
    "cooperative depot": "cooperative-depot.html",
    "jeepneys & e-trikes": "cooperative-mobility.html",
    "13-unit ip fleet": "ip-tanker-fleet.html",
    "tanker fleet": "ip-tanker-fleet.html"
  };

  document.querySelectorAll(".brand").forEach((link) => {
    link.setAttribute("href", "home.html");
  });

  document.querySelectorAll("nav a").forEach((link) => {
    const key = link.textContent.replace(/\s+/g, " ").trim().toLowerCase();
    if (routes[key]) link.setAttribute("href", routes[key]);
  });

  const sitePages = [
    ["Home", "home.html"],
    ["Why AGE", "why-age.html"],
    ["Hybrid Energy Hub", "hybrid-energy-hub.html"],
    ["Product Configurations", "configurations.html"],
    ["Grassroots", "grassroots.html"],
    ["Impact & Growth", "impact-growth.html"],
    ["Build With Us", "build-with-us.html"],
    ["Partnerships", "partnerships.html"],
    ["Where We Start", "where-we-start.html"],
    ["Contact", "contact.html"],
    ["Cooperative Depot", "cooperative-depot.html"],
    ["Cooperative Mobility", "cooperative-mobility.html"],
    ["AGE Logistics", "age-logistics.html"],
    ["Istasyong Pinoy Tanker Fleet", "ip-tanker-fleet.html"]
  ];

  const footer = document.querySelector(".site-footer, .ops-footer");
  if (footer && !footer.querySelector(".site-directory")) {
    const directory = document.createElement("nav");
    directory.className = "site-directory";
    directory.setAttribute("aria-label", "Explore all pages");
    directory.style.cssText = "padding:24px clamp(20px,5vw,84px) 28px;border-top:1px solid rgba(255,255,255,.2);color:inherit";

    const heading = document.createElement("p");
    heading.textContent = "Explore the site";
    heading.style.cssText = "margin:0 0 12px;font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#9BEADD";
    directory.appendChild(heading);

    const links = document.createElement("div");
    links.style.cssText = "display:flex;flex-wrap:wrap;gap:9px 18px;align-items:center";
    sitePages.forEach(([label, href]) => {
      const link = document.createElement("a");
      link.href = href;
      link.textContent = label;
      link.style.cssText = "color:inherit;opacity:.9;text-decoration:underline;text-underline-offset:3px;font-size:12px";
      links.appendChild(link);
    });
    directory.appendChild(links);
    footer.appendChild(directory);
  }

  const benefitSteps = [
    ["Access that keeps value local", "Reliable fuel, charging and member services bring everyday energy closer to the people and businesses that depend on it.", "More value, closer to home."],
    ["Local roles, lasting livelihoods", "Cooperative-led services create room for local capability, skilled work and trusted community operations.", "Jobs rooted in community."],
    ["Productivity that reaches members", "Dependable energy supports transport, enterprise and the daily journeys that keep local economies moving.", "More time for what matters."],
    ["Trust built into the system", "Clear records and shared governance help members see how services are used and how decisions are made.", "Confidence to participate."],
    ["Growth that circulates", "Value created through local services can strengthen cooperative capacity, widen member benefits and support new opportunities.", "A stronger cooperative future."]
  ];
  const loopItems = [...document.querySelectorAll(".loop-item")];
  const benefitPanel = document.querySelector(".benefit-panel");
  if (benefitPanel && loopItems.length) {
    const eyebrow = benefitPanel.querySelector(".eyebrow");
    const title = benefitPanel.querySelector("h3");
    const copy = benefitPanel.querySelector("p:not(.eyebrow)");
    const outcome = benefitPanel.querySelector("strong");
    const selectBenefit = (index) => {
      const step = benefitSteps[index];
      if (!step) return;
      loopItems.forEach((item, itemIndex) => {
        const selected = itemIndex === index;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      if (eyebrow) eyebrow.textContent = "Benefit pathway";
      if (title) title.textContent = step[0];
      if (copy) copy.textContent = step[1];
      if (outcome) outcome.textContent = step[2];
    };
    loopItems.forEach((item, index) => {
      item.addEventListener("click", () => selectBenefit(index));
      item.addEventListener("pointerenter", () => selectBenefit(index));
      item.addEventListener("focus", () => selectBenefit(index));
    });
    selectBenefit(0);
  }

  document.querySelectorAll(".metric-toggle").forEach((button, index) => {
    const metric = button.closest(".metric");
    const definition = metric?.querySelector(".metric-definition");
    if (!metric || !definition) return;
    if (!definition.id) definition.id = `metric-definition-${index + 1}`;
    button.setAttribute("aria-controls", definition.id);
    button.setAttribute("aria-expanded", "false");
    definition.setAttribute("aria-hidden", "true");
    button.addEventListener("click", () => {
      const open = !metric.classList.contains("is-open");
      metric.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", String(open));
      button.textContent = open ? "Hide definition" : "View definition";
      definition.setAttribute("aria-hidden", String(!open));
    });
  });
})();

// Phone / tablet menu button for the shared header.
(() => {
  const header = document.querySelector(".age-header");
  const btn = header && header.querySelector(".age-menu-btn");
  if (!btn) return;
  const setOpen = (open) => {
    header.classList.toggle("age-menu-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  btn.addEventListener("click", () => setOpen(!header.classList.contains("age-menu-open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  document.addEventListener("click", (e) => { if (!header.contains(e.target)) setOpen(false); });
  header.querySelectorAll(".age-nav a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
})();
