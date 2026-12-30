document.addEventListener("DOMContentLoaded", () => {

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  const contactModal = $("#contactModal");
  const serviceModal = $("#serviceModal");
  const progress = $("#pageProgress");

  /* CURRENT YEAR */
  const year = $("#year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  /* MOBILE NAVIGATION */
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    $$("a", mainNav).forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", event => {
      if (
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* HERO SLIDESHOW — CHANGES EVERY 3 SECONDS */
  const slides = $$(".hero-slide");
  const indicators = $("#heroIndicators");
  let slideIndex = 0;
  let slideTimer;

  function showSlide(index) {
    if (!slides.length) return;

    slideIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === slideIndex);
    });

    if (indicators) {
      $$("button", indicators).forEach((button, i) => {
        button.classList.toggle("active", i === slideIndex);
      });
    }
  }

  function startSlideshow() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      showSlide(slideIndex + 1);
    }, 3000);
  }

  if (slides.length) {
    if (indicators) {
      slides.forEach((slide, i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.setAttribute("aria-label", `Show image ${i + 1}`);

        button.addEventListener("click", () => {
          showSlide(i);
          startSlideshow();
        });

        indicators.appendChild(button);
      });
    }

    showSlide(0);
    startSlideshow();

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        clearInterval(slideTimer);
      } else {
        startSlideshow();
      }
    });
  }

  /* CONTACT MODAL */
  function openContact() {
    if (!contactModal) return;

    contactModal.classList.add("open");
    contactModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    setTimeout(() => {
      $("#fullName")?.focus();
    }, 200);
  }

  function closeContact() {
    if (!contactModal) return;

    contactModal.classList.remove("open");
    contactModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  $$(".open-contact").forEach(button => {
    button.addEventListener("click", openContact);
  });

  $$("[data-close-modal]").forEach(button => {
    button.addEventListener("click", closeContact);
  });

  /* SERVICE DETAIL MODAL */
  const serviceDetails = {
    robotics: {
      title: "Robotics & Engineering",
      text: "Explore robotic concepts, prototypes and engineering-led solutions. From concept development to integrating sensors, mechanisms and intelligent control, the focus is on turning practical challenges into working ideas."
    },

    ai: {
      title: "AI & Machine Learning",
      text: "Discover intelligent systems that can analyse information, recognise patterns and support better decisions. We explore practical AI and machine-learning applications shaped around real business and operational needs."
    },

    web: {
      title: "Web & App Development",
      text: "Build responsive websites, web platforms and mobile applications with clear user journeys, thoughtful interfaces and scalable foundations. Each experience is planned around the people who will use it."
    },

    stem: {
      title: "STEM & Innovation",
      text: "Encourage learning through making, testing and experimenting. STEM initiatives connect science, technology, engineering and mathematics with hands-on projects that build curiosity and creative problem-solving."
    },

    automation: {
      title: "Automation & IoT",
      text: "Connect devices, data and workflows to make processes more efficient. Explore sensor-based systems, connected products and automation ideas that reduce repetitive work and improve visibility."
    },

    design: {
      title: "Digital Experiences",
      text: "Create engaging digital experiences through user-centred design, visual systems and intuitive interactions. The goal is to make technology feel clear, useful and memorable."
    }
  };

  function openService(key) {
    const details = serviceDetails[key];

    if (!details || !serviceModal) return;

    $("#serviceTitle").textContent = details.title;
    $("#serviceDescription").textContent = details.text;

    serviceModal.classList.add("open");
    serviceModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeService() {
    if (!serviceModal) return;

    serviceModal.classList.remove("open");
    serviceModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  $$("[data-service]").forEach(button => {
    button.addEventListener("click", () => {
      openService(button.dataset.service);
    });
  });

  $$("[data-close-service]").forEach(button => {
    button.addEventListener("click", closeService);
  });

  $(".service-enquire")?.addEventListener("click", () => {
    closeService();
    openContact();
  });

  /* CONTINUOUS INDUSTRY LOGOS — FLOW DOWN THE WINDING ROAD */
  const roadSvg = $(".road-svg");
  const roadPath = roadSvg?.querySelector(".road-line");
  const industryImages = $$(".industry-logo img");

  if (
    roadSvg &&
    roadPath &&
    typeof roadPath.getTotalLength === "function" &&
    typeof roadPath.getPointAtLength === "function" &&
    industryImages.length
  ) {
    const svgNS = "http://www.w3.org/2000/svg";
    const pathLength = roadPath.getTotalLength();
    const logoSize = 44;
    const speed = 58;
    const movingLogos = [];

    if (pathLength > 0) {
      let defs = roadSvg.querySelector("defs");

      if (!defs) {
        defs = document.createElementNS(svgNS, "defs");
        roadSvg.insertBefore(defs, roadSvg.firstChild);
      }

      industryImages.forEach((sourceImage, index) => {
        const source =
          sourceImage.currentSrc ||
          sourceImage.getAttribute("src");

        if (!source) return;

        const clipId = `road-logo-clip-${index}-${Math.random()
          .toString(36)
          .slice(2, 8)}`;

        const clipPath = document.createElementNS(svgNS, "clipPath");
        clipPath.setAttribute("id", clipId);
        clipPath.setAttribute("clipPathUnits", "userSpaceOnUse");

        const clipCircle = document.createElementNS(svgNS, "circle");
        clipCircle.setAttribute("cx", String(logoSize / 2));
        clipCircle.setAttribute("cy", String(logoSize / 2));
        clipCircle.setAttribute("r", String(logoSize / 2 - 4));

        clipPath.appendChild(clipCircle);
        defs.appendChild(clipPath);

        const group = document.createElementNS(svgNS, "g");
        group.setAttribute("class", "road-moving-logo");
        group.setAttribute("aria-hidden", "true");
        group.style.pointerEvents = "none";

        const badge = document.createElementNS(svgNS, "circle");
        badge.setAttribute("cx", String(logoSize / 2));
        badge.setAttribute("cy", String(logoSize / 2));
        badge.setAttribute("r", String(logoSize / 2 - 1));
        badge.setAttribute("fill", "#ffffff");
        badge.setAttribute("stroke", "#176bff");
        badge.setAttribute("stroke-width", "2");

        const image = document.createElementNS(svgNS, "image");
        image.setAttribute("href", source);
        image.setAttribute("x", "4");
        image.setAttribute("y", "4");
        image.setAttribute("width", String(logoSize - 8));
        image.setAttribute("height", String(logoSize - 8));
        image.setAttribute("preserveAspectRatio", "xMidYMid meet");
        image.setAttribute("clip-path", `url(#${clipId})`);

        group.appendChild(badge);
        group.appendChild(image);
        roadSvg.appendChild(group);

        movingLogos.push({
          element: group,
          distance:
            (index / Math.max(industryImages.length, 1)) * pathLength
        });
      });

      let previousTime = 0;
      let animationFrame = 0;

      function animateRoadLogos(timestamp) {
        if (!previousTime) previousTime = timestamp;

        const delta = Math.min(
          (timestamp - previousTime) / 1000,
          0.05
        );

        previousTime = timestamp;

        movingLogos.forEach(item => {
          // Path direction should run from the top of the road to the bottom.
          item.distance =
            (item.distance + speed * delta) % pathLength;

          const point = roadPath.getPointAtLength(item.distance);

          item.element.setAttribute(
            "transform",
            `translate(${point.x - logoSize / 2}, ${point.y - logoSize / 2})`
          );
        });

        animationFrame = requestAnimationFrame(animateRoadLogos);
      }

      function startRoadAnimation() {
        if (!animationFrame) {
          previousTime = 0;
          animationFrame = requestAnimationFrame(animateRoadLogos);
        }
      }

      function stopRoadAnimation() {
        if (animationFrame) {
          cancelAnimationFrame(animationFrame);
          animationFrame = 0;
        }
      }

      startRoadAnimation();

      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          stopRoadAnimation();
        } else {
          startRoadAnimation();
        }
      });
    }
  }

  /* CLICK IMAGE TO ENLARGE AND GLOW */
  $$(".feature-image-wrap").forEach(box => {
    box.setAttribute("role", "button");
    box.setAttribute("tabindex", "0");
    box.setAttribute("aria-pressed", "false");

    function toggleImage() {
      const wasActive = box.classList.contains("is-glowing");

      $$(".feature-image-wrap").forEach(item => {
        item.classList.remove("is-glowing");
        item.setAttribute("aria-pressed", "false");
      });

      if (!wasActive) {
        box.classList.add("is-glowing");
        box.setAttribute("aria-pressed", "true");
      }
    }

    box.addEventListener("click", toggleImage);

    box.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleImage();
      }
    });
  });

  /* INDUSTRY LOGOS — CLICK TO ENLARGE AND GLOW */
  $$(".industry-logo").forEach(item => {
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");

    function toggleLogo() {
      const wasActive = item.classList.contains("is-glowing");

      $$(".industry-logo").forEach(logo => {
        logo.classList.remove("is-glowing");
      });

      if (!wasActive) {
        item.classList.add("is-glowing");
      }
    }

    item.addEventListener("click", toggleLogo);

    item.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleLogo();
      }
    });
  });

  /* PLACE IMAGES — CLICK GLOW */
  $$(".place-image").forEach(item => {
    item.addEventListener("click", () => {
      item.classList.toggle("is-glowing");
    });
  });

  /* SCROLL REVEAL */
  const revealItems = $$(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  /* SCROLL PROGRESS */
  function updateProgress() {
    if (!progress) return;

    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const amount = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progress.style.width = `${amount}%`;
  }

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  updateProgress();

  /* FAQ PLUS / MINUS */
  $$(".faq-list details").forEach(detail => {
    const symbol = $("summary span", detail);
    if (!symbol) return;

    detail.addEventListener("toggle", () => {
      symbol.textContent = detail.open ? "−" : "+";
    });
  });

  /* CONTACT FORM — NAME, EMAIL AND INDIAN MOBILE VALIDATION */
  const contactForm = $("#contactForm");
  const nameInput = $("#fullName");
  const emailInput = $("#email");
  const phoneInput = $("#phone");
  const formStatus = $("#formStatus");

  /* NAME — TITLE CASE */
  function titleCaseName(value) {
    return value
      .trim()
      .replace(/\s+/g, " ")
      .toLocaleLowerCase("en-IN")
      .replace(/(^|[\s'-])([a-z])/g, (_, separator, letter) =>
        separator + letter.toLocaleUpperCase("en-IN")
      );
  }

  if (nameInput) {
    nameInput.addEventListener("blur", () => {
      nameInput.value = titleCaseName(nameInput.value);
      nameInput.setCustomValidity("");
    });

    nameInput.addEventListener("input", () => {
      nameInput.setCustomValidity("");
    });
  }

  /* EMAIL VALIDATION */
  function validateEmail() {
    if (!emailInput) return true;

    const email = emailInput.value.trim();

    const validEmail =
      /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)+$/i.test(email);

    emailInput.setCustomValidity(
      validEmail
        ? ""
        : "Please enter a valid email address, for example name@example.com."
    );

    return validEmail;
  }

  if (emailInput) {
    emailInput.addEventListener("input", validateEmail);
    emailInput.addEventListener("blur", validateEmail);
  }

  /* INDIAN MOBILE NUMBER VALIDATION */
  function validatePhone() {
    if (!phoneInput) return true;

    const phone = phoneInput.value.trim();
    let message = "";

    if (!phone) {
      message = "Please enter your 10-digit mobile number.";
    } else if (!/^[6-9]/.test(phone)) {
      message = "Indian mobile numbers must start with 6, 7, 8 or 9.";
    } else if (!/^[6-9][0-9]{9}$/.test(phone)) {
      message = "Please enter exactly 10 digits after +91.";
    }

    phoneInput.setCustomValidity(message);

    return !message;
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      phoneInput.value = phoneInput.value
        .replace(/\D/g, "")
        .slice(0, 10);

      validatePhone();
    });

    phoneInput.addEventListener("blur", validatePhone);
  }

  /* CONTACT FORM SUBMISSION */
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();

      if (nameInput) {
        nameInput.value = titleCaseName(nameInput.value);
      }

      const emailValid = validateEmail();
      const phoneValid = validatePhone();

      if (
        !emailValid ||
        !phoneValid ||
        !contactForm.reportValidity()
      ) {
        if (formStatus) {
          formStatus.textContent = !emailValid
            ? "Please enter a valid email address."
            : "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.";
        }

        return;
      }

      const name = nameInput?.value.trim() || "";
      const email = emailInput?.value.trim() || "";
      const phone = phoneInput?.value.trim() || "";

      const interest =
        $("#interest")?.value || "Not specified";

      const message =
        $("#message")?.value.trim() || "";

      const subject = encodeURIComponent(
        `Website enquiry — ${interest}`
      );

      const body = encodeURIComponent(
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Phone: +91 ${phone}\n` +
        `Interest: ${interest}\n\n` +
        `Message:\n${message}`
      );

      if (formStatus) {
        formStatus.textContent =
          "Opening your email application...";
      }

      window.location.href =
        `mailto:info@pararobo.in?subject=${subject}&body=${body}`;
    });
  }

  /* WHATSAPP BUTTON */
  const whatsappButton = $("#whatsappButton");
  const officialWhatsAppNumber = "";

  if (whatsappButton && officialWhatsAppNumber) {
    whatsappButton.href =
      `https://wa.me/${officialWhatsAppNumber}?text=${encodeURIComponent(
        "Hello ParaRobo, I would like to discuss a project."
      )}`;
  } else if (whatsappButton) {
    whatsappButton.addEventListener("click", event => {
      event.preventDefault();
      openContact();
    });
  }

  /* ESCAPE KEY CLOSES MODALS */
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeContact();
      closeService();
    }
  });

});