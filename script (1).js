/* ==========================================================
       script.js — Digital Marketing Training Centre
       1. Mobile menu            4. FAQ accordion
       2. Header & scroll spy    5. Animated counters
       3. Course filter          6. Enquiry form
       ========================================================== */

/* ---------- 1. Mobile menu ---------- */
const header = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function () {
  const isOpen = header.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// Close the mobile menu when a link is tapped
mainNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    header.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  });
});

/* ---------- 2. Header shadow, back-to-top & scroll spy ---------- */
const backToTop = document.getElementById("backToTop");
const navLinks = mainNav.querySelectorAll('a[href^="#"]:not(.header-cta)');
const sections = ["home", "about", "courses", "why-us", "contact"]
  .map(function (id) {
    return document.getElementById(id);
  })
  .filter(Boolean);

function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 10);
  backToTop.classList.toggle("show", window.scrollY > 600);

  // Highlight the nav link of the section currently on screen
  let currentId = "home";
  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 160) currentId = section.id;
  });
  navLinks.forEach(function (link) {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + currentId,
    );
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------- 3. Course filter ---------- */
const filterButtons = document.querySelectorAll(".filter-btn");
const courseCards = document.querySelectorAll(".course-card");
const noCourses = document.getElementById("noCourses");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");
    let visibleCount = 0;
    courseCards.forEach(function (card) {
      const categories = card.getAttribute("data-category").split(" ");
      const show = filter === "all" || categories.includes(filter);
      card.classList.toggle("hidden", !show);
      if (show) visibleCount++;
    });
    noCourses.classList.toggle("show", visibleCount === 0);
  });
});

// "Enquire" buttons pre-select the course in the contact form
const courseSelect = document.getElementById("fieldCourse");
document.querySelectorAll("[data-course]").forEach(function (link) {
  link.addEventListener("click", function () {
    courseSelect.value = link.getAttribute("data-course");
  });
});

/* ---------- 4. FAQ accordion ---------- */
document.querySelectorAll(".faq-item").forEach(function (item) {
  const question = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");

  question.addEventListener("click", function () {
    const isOpen = item.classList.contains("open");

    // Close every other answer first
    document.querySelectorAll(".faq-item.open").forEach(function (openItem) {
      openItem.classList.remove("open");
      openItem.querySelector(".faq-answer").style.maxHeight = null;
      openItem
        .querySelector(".faq-question")
        .setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
      question.setAttribute("aria-expanded", "true");
    }
  });
});

/* ---------- 5. Animated counters ---------- */
const counters = document.querySelectorAll(".counter");
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

function animateCounter(counter) {
  const target = Number(counter.getAttribute("data-target"));
  const suffix = counter.getAttribute("data-suffix") || "";
  if (reduceMotion) {
    counter.textContent = target.toLocaleString("en-IN") + suffix;
    return;
  }
  const duration = 1600;
  const startTime = performance.now();
  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.round(target * progress);
    counter.textContent = value.toLocaleString("en-IN") + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 },
);
counters.forEach(function (counter) {
  counterObserver.observe(counter);
});

/* ---------- 6. Enquiry form checking ---------- */
const form = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Stop the page from reloading

  const name = document.getElementById("fieldName").value.trim();
  const phone = document.getElementById("fieldPhone").value.trim();
  const email = document.getElementById("fieldEmail").value.trim();
  const course = courseSelect.value;
  const phoneDigits = phone.replace(/\D/g, "");

  let error = "";
  if (name.length < 2) {
    error = "Please enter your name.";
  } else if (phoneDigits.length < 10) {
    error =
      "Please enter a valid phone / WhatsApp number (at least 10 digits).";
  } else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error = "Please check your email address — it does not look complete.";
  } else if (!course) {
    error = "Please select a course, or choose “Not sure — please guide me”.";
  }

  if (error) {
    formMessage.className = "form-message error";
    formMessage.textContent = error;
    return;
  }

  formMessage.className = "form-message success";
  formMessage.textContent =
    "Thank you, " +
    name.split(" ")[0] +
    "! Your enquiry for “" +
    course +
    "” is noted. Our counsellor will call you on " +
    phone +
    " shortly.";
  form.reset();
});

/* Footer year — always shows the current year */
document.getElementById("year").textContent = new Date().getFullYear();
