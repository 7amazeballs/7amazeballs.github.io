// ===== MOBILE MENU =====
const hamIcon = document.querySelector(".ham-menu");
const hamMenu = document.querySelector(".menu");
const hamBtn = document.querySelector("#hamBtn");
const menuLinks = document.querySelectorAll(".menu-link");

if (hamIcon && hamMenu && hamBtn) {
  hamIcon.addEventListener("click", (e) => {
    e.stopPropagation();
    hamMenu.classList.toggle("visible");

    if (hamMenu.classList.contains("visible")) {
      hamBtn.classList.remove("fa-bars");
      hamBtn.classList.add("fa-xmark");
    } else {
      hamBtn.classList.remove("fa-xmark");
      hamBtn.classList.add("fa-bars");
    }
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (
      hamMenu.classList.contains("visible") &&
      !hamMenu.contains(e.target) &&
      !hamIcon.contains(e.target)
    ) {
      hamMenu.classList.remove("visible");
      hamBtn.classList.remove("fa-xmark");
      hamBtn.classList.add("fa-bars");
    }
  });

  // Close on menu link click
  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamMenu.classList.remove("visible");
      hamBtn.classList.remove("fa-xmark");
      hamBtn.classList.add("fa-bars");
    });
  });
}

// ===== NAV ACTIVE ON SCROLL =====
const sections = document.querySelectorAll("main[id], section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function setActiveLink() {
  let scrollPos = window.scrollY + 120;

  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach((link) => link.classList.remove("active"));
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveLink);

// ===== SMOOTH SCROLL (header offset) =====
[...navLinks, ...menuLinks].forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const topOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - topOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  });
});

// ===== SWIPER: SERVICES =====
const servicesSwiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

// ===== SWIPER: TESTIMONIALS =====
const testimonialSwiper = new Swiper(".testimonialSwiper", {
  slidesPerView: 1,
  loop: true,
  spaceBetween: 10,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".testimonial-pagination",
    clickable: true,
  },
});

// ===== REVEAL ON SCROLL =====
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("active"));
}

// ===== COUNTERS =====
const counters = document.querySelectorAll(".counter");
let countersStarted = false;

function startCounters() {
  if (countersStarted) return;
  countersStarted = true;

  counters.forEach((counter) => {
    const target = parseFloat(counter.getAttribute("data-target")) || 0;
    const isDecimal = !Number.isInteger(target);
    const duration = 1800;
    const start = 0;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      let value = start + (target - start) * progress;
      if (isDecimal) value = value.toFixed(1);
      else value = Math.round(value);

      counter.textContent = value;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  });
}

if (counters.length) {
  const statsSection = counters[0].closest(".stats");
  if (statsSection && "IntersectionObserver" in window) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCounters();
            statsObserver.unobserve(statsSection);
          }
        });
      },
      { threshold: 0.3 }
    );
    statsObserver.observe(statsSection);
  } else {
    startCounters();
  }
}

// ===== CONTACT FORM HANDLING =====
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      if (formStatus) {
        formStatus.textContent =
          "Please fill in your name, email, and message.";
        formStatus.style.color = "#cf0000";
      }
      return;
    }

    const submitButton = contactForm.querySelector("button[type='submit']");
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }
    if (formStatus) {
      formStatus.textContent = "Sending your message...";
      formStatus.style.color = "#555";
    }

    // Simulated submit
    setTimeout(() => {
      contactForm.reset();
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
      }
      if (formStatus) {
        formStatus.textContent =
          "Thank you for your message! We’ll get back to you soon.";
        formStatus.style.color = "#1a7f1a";
      }
    }, 1200);
  });
}

// ===== BACK TO TOP BUTTON =====
const backToTopBtn = document.querySelector(".back-to-top");

function handleBackToTopVisibility() {
  if (!backToTopBtn) return;
  if (window.scrollY > 400) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
}

window.addEventListener("scroll", handleBackToTopVisibility);

if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===== FOOTER YEAR =====
const yearSpan = document.querySelector("#year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ===== SCROLL PROGRESS BAR =====
const progressBar = document.querySelector(".scroll-progress-bar");
function updateScrollProgress() {
  if (!progressBar) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}
window.addEventListener("scroll", updateScrollProgress);

// ===== TYPEWRITER EFFECT =====
const typewriterElement = document.getElementById("typewriter");
const typewriterWords = ["founders", "local brands", "creators", "growing teams"];
let typewriterIndex = 0;
let charIndex = 0;
let typingForward = true;
let lastTimestamp = 0;

function typewriterStep(timestamp) {
  if (!typewriterElement) return;

  const speed = 120;
  const eraseSpeed = 60;
  const pause = 800;

  if (!lastTimestamp) lastTimestamp = timestamp;
  const delta = timestamp - lastTimestamp;

  if (typingForward) {
    if (delta > speed) {
      const word = typewriterWords[typewriterIndex];
      charIndex++;
      typewriterElement.textContent = word.slice(0, charIndex);
      lastTimestamp = timestamp;

      if (charIndex === word.length) {
        typingForward = false;
        lastTimestamp += pause;
      }
    }
  } else {
    if (delta > eraseSpeed) {
      const word = typewriterWords[typewriterIndex];
      charIndex--;
      typewriterElement.textContent = word.slice(0, charIndex);
      lastTimestamp = timestamp;

      if (charIndex === 0) {
        typingForward = true;
        typewriterIndex = (typewriterIndex + 1) % typewriterWords.length;
      }
    }
  }

  requestAnimationFrame(typewriterStep);
}

if (typewriterElement) {
  requestAnimationFrame(typewriterStep);
}

// ===== FAQ ACCORDION =====
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");
  if (!questionBtn || !answer) return;

  questionBtn.addEventListener("click", () => {
    const isOpen = item.classList.contains("active");

    // Close others
    faqItems.forEach((other) => {
      if (other !== item) {
        other.classList.remove("active");
      }
    });

    if (isOpen) {
      item.classList.remove("active");
    } else {
      item.classList.add("active");
    }
  });
});
