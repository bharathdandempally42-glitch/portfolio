const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const themeToggle = document.querySelector(".theme-toggle");
const roleWord = document.querySelector("#role-word");
const localTime = document.querySelector("#local-time");
const roles = ["developer", "freelancer", "digital creator", "IoT builder"];
let roleIndex = 0;

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  });
});

themeToggle.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark-mode");
  themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
});

const hireTrigger = document.querySelector("#hire-me-trigger");
const hireDialog = document.querySelector("#hire-dialog");
const hireForm = document.querySelector("#hire-form");
const hireError = document.querySelector("#hire-error");
const hireStatus = document.querySelector("#hire-status");

function clearHireStatus() {
  hireStatus.hidden = true;
  hireStatus.textContent = "";
  hireStatus.className = "hire-status";
}

function showHireStatus(type, message) {
  hireStatus.textContent = message;
  hireStatus.className = `hire-status is-${type}`;
  hireStatus.hidden = false;
}

hireTrigger.addEventListener("click", () => {
  hireError.hidden = true;
  clearHireStatus();
  hireDialog.showModal();
});
hireDialog.querySelector(".hire-dialog-close").addEventListener("click", () => hireDialog.close());
hireDialog.addEventListener("click", (event) => {
  if (event.target === hireDialog) hireDialog.close();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && hireDialog.open) {
    event.preventDefault();
    hireDialog.close();
  }
}, true);
hireForm.addEventListener("change", () => {
  if (hireForm.querySelector('input[name="service-choice"]:checked')) hireError.hidden = true;
  clearHireStatus();
});
hireForm.addEventListener("input", clearHireStatus);
hireForm.addEventListener("submit", async (event) => {
  const services = new FormData(hireForm).getAll("service-choice");
  if (services.length === 0) {
    hireError.hidden = false;
    event.preventDefault();
    hireForm.querySelector('input[name="service-choice"]').focus();
    return;
  }

  event.preventDefault();
  hireError.hidden = true;
  clearHireStatus();

  if (window.location.protocol === "file:") {
    showHireStatus("error", "This form needs the portfolio to be hosted online. For a local preview, email Bharath at bharathdandempally42@gmail.com.");
    return;
  }

  hireForm.querySelector('input[name="services"]').value = services.join(", ");
  hireForm.querySelector('input[name="_subject"]').value = `Portfolio inquiry: ${services.join(", ")}`;
  hireForm.querySelector('input[name="_replyto"]').value = hireForm.querySelector('input[name="email"]').value;

  const formData = Object.fromEntries(new FormData(hireForm).entries());
  delete formData["service-choice"];
  const submitButton = hireForm.querySelector(".hire-submit");
  const formFields = [...hireForm.querySelectorAll('input:not([type="hidden"]), textarea')];
  submitButton.disabled = true;
  submitButton.setAttribute("aria-busy", "true");
  formFields.forEach((field) => { field.disabled = true; });
  showHireStatus("pending", "Sending your inquiry…");

  try {
    const response = await fetch("https://formsubmit.co/ajax/bharathdandempally42@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(formData),
    });
    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error(`FormSubmit returned an unreadable response (HTTP ${response.status}).`);
    }

    if (!response.ok || (result.success !== true && result.success !== "true")) {
      throw new Error(typeof result.message === "string" ? result.message : `FormSubmit rejected the request (HTTP ${response.status}).`);
    }

    hireForm.reset();
    hireError.hidden = true;
    showHireStatus("success", "Your inquiry was sent successfully. Bharath will get back to you soon.");
  } catch (error) {
    const detail = error instanceof Error && error.message !== "Failed to fetch" ? ` ${error.message}` : "";
    showHireStatus("error", `We couldn’t send your inquiry.${detail} Please try again or email Bharath directly at bharathdandempally42@gmail.com.`);
  } finally {
    submitButton.disabled = false;
    submitButton.removeAttribute("aria-busy");
    formFields.forEach((field) => { field.disabled = false; });
  }
});

function updateLocalTime() {
  localTime.textContent = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
}
updateLocalTime();
window.setInterval(updateLocalTime, 30000);

window.setInterval(() => {
  roleWord.classList.add("changing");
  window.setTimeout(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleWord.textContent = roles[roleIndex];
    roleWord.classList.remove("changing");
  }, 220);
}, 2800);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
  revealObserver.observe(element);
});

const doorGrid = document.querySelector(".service-grid");
const doorPanel = document.querySelector("#door-detail");
const doorButtons = [...document.querySelectorAll("[data-door]")];
const doorInfo = {
  web: {
    title: "Web Development",
    kicker: "WEB / FROM SKETCH TO LIVE SITE",
    description: "Clear, responsive websites shaped around the people who use them.",
    points: ["Plan structure and content", "Build responsive interfaces", "Connect pages to APIs and data", "Test, refine, and launch"],
  },
  app: {
    title: "App Development",
    kicker: "APPS / THOUGHTFUL BY DESIGN",
    description: "Practical app experiences, designed around the task at hand.",
    points: ["Map screens and user flows", "Shape clear app interfaces", "Connect data and services", "Test the experience end to end"],
  },
  built: {
    title: "Things I’ve Built",
    kicker: "A FEW AREAS I EXPLORE",
    description: "Hands-on exploration across software, data, and connected devices.",
    points: ["Full-stack web experiences", "Machine-learning concepts", "Sensor-based IoT prototypes", "Interfaces for live data and insights"],
  },
  creator: {
    title: "Digital Creator",
    kicker: "DIGITAL / IDEAS WITH PERSONALITY",
    description: "Creative digital work with an eye for clarity and visual storytelling.",
    points: ["Develop digital concepts", "Create web-ready visual assets", "Shape simple visual stories", "Keep each idea clear and consistent"],
  },
};
let activeDoor = null;

function showDoor(button) {
  if (!doorGrid || !doorPanel || activeDoor === button) return;
  const content = doorInfo[button.dataset.door];
  if (!content) return;

  doorButtons.forEach((door) => {
    door.classList.toggle("is-active", door === button);
    door.setAttribute("aria-expanded", String(door === button));
    door.style.removeProperty("--door-shift");
  });

  const gridBounds = doorGrid.getBoundingClientRect();
  const buttonBounds = button.getBoundingClientRect();
  button.style.setProperty("--door-shift", `${gridBounds.left + 28 - buttonBounds.left}px`);
  doorGrid.classList.add("has-active");
  doorPanel.querySelector(".door-detail-kicker").textContent = content.kicker;
  doorPanel.querySelector("h3").textContent = content.title;
  doorPanel.querySelector("p").textContent = content.description;
  const list = doorPanel.querySelector("ul");
  list.replaceChildren(...content.points.map((point) => {
    const item = document.createElement("li");
    item.textContent = point;
    return item;
  }));
  doorPanel.setAttribute("aria-hidden", "false");
  activeDoor = button;
}

function hideDoor() {
  if (!doorGrid || !doorPanel || !activeDoor) return;
  doorButtons.forEach((door) => {
    door.classList.remove("is-active");
    door.setAttribute("aria-expanded", "false");
    door.style.removeProperty("--door-shift");
  });
  doorGrid.classList.remove("has-active");
  doorPanel.setAttribute("aria-hidden", "true");
  activeDoor = null;
}

doorButtons.forEach((button) => {
  button.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "touch") showDoor(button);
  });
  button.addEventListener("focus", () => showDoor(button));
  button.addEventListener("click", () => showDoor(button));
});

doorGrid.addEventListener("pointerleave", (event) => {
  if (event.pointerType !== "touch" && !doorGrid.contains(document.activeElement)) hideDoor();
});
doorGrid.addEventListener("focusout", (event) => {
  if (!doorGrid.contains(event.relatedTarget) && !doorGrid.matches(":hover")) hideDoor();
});
doorGrid.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const focusedDoor = activeDoor;
    hideDoor();
    focusedDoor?.focus();
  }
});

const stage = document.querySelector("#portrait-stage");
const portrait = document.querySelector(".portrait-card");
const finePointer = window.matchMedia("(pointer: fine)").matches;

if (stage && finePointer) {
  stage.addEventListener("pointermove", (event) => {
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    portrait.style.transform = `translate(-50%, -50%) rotateY(${x * 7}deg) rotateX(${y * -5}deg)`;
  });
  stage.addEventListener("pointerleave", () => {
    portrait.style.transform = "translate(-50%, -50%)";
  });
}
