(() => {

  // =========================
  // ACTIVE MENU AU SCROLL
  // =========================
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;

      if (scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");

      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });


  // =========================
  // SCROLL FADE-IN OBSERVER
  // =========================
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {

        e.target.classList.add('visible');

        // animation des enfants (stagger)
        const children = e.target.querySelectorAll('.fade-up');

        children.forEach((child, i) => {
          setTimeout(() => {
            child.classList.add('visible');
          }, i * 120);
        });
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-up').forEach(el => {
    observer.observe(el);
  });


  // =========================
  // SKILL BARS OBSERVER
  // =========================
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {

        e.target.querySelectorAll('.skill-bar-fill').forEach((bar, i) => {
          bar.style.animationDelay = (i * 0.2) + 's';
          bar.style.animationPlayState = 'running';
        });

      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skills-grid').forEach(el => {
    barObserver.observe(el);
  });

  // pause animations au départ
  document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    bar.style.animationPlayState = 'paused';
  });


  // =========================
  // RESPONSIVE NAVIGATION
  // =========================
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-links");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
      });
    });
  }

})();