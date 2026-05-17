
    // ===== Config =====
    (function () {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;

      // ===== Loader =====
      const loader = document.getElementById("pageLoader");
      window.addEventListener("load", function () {
        setTimeout(function () {
          loader.classList.add("hide");
        }, 1100);
      });

      // ===== Navbar + Mobile Menu =====
      const navbar = document.getElementById("navbar");
      const menuBtn = document.getElementById("menuBtn");
      const navLinks = document.getElementById("navLinks");
      const navAnchors = navLinks ? Array.from(navLinks.querySelectorAll("a")) : [];
      const backTop = document.getElementById("backTop");

      function closeMenu() {
        if (!navbar || !menuBtn) return;
        navbar.classList.remove("open");
        menuBtn.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
      }

      if (menuBtn && navbar) {
        menuBtn.addEventListener("click", function () {
          const isOpen = navbar.classList.toggle("open");
          menuBtn.classList.toggle("active", isOpen);
          menuBtn.setAttribute("aria-expanded", String(isOpen));
        });
      }

      navAnchors.forEach(function (link) {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
      });

      function onScroll() {
        if (!navbar) return;
        navbar.classList.toggle("scrolled", window.scrollY > 10);
        if (backTop) {
          backTop.classList.toggle("show", window.scrollY > 500);
        }
      }

      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();

      if (backTop) {
        backTop.addEventListener("click", function () {
          window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        });
      }

      // ===== Scroll spy =====
      const sections = ["home", "about", "skills", "projects", "experience", "education", "contact"]
        .map(function (id) { return document.getElementById(id); })
        .filter(Boolean);

      if (sections.length && navAnchors.length) {
        const spyObserver = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              const id = entry.target.getAttribute("id");
              navAnchors.forEach(function (a) {
                a.classList.toggle("active", a.getAttribute("href") === "#" + id);
              });
            });
          },
          { threshold: 0.35, rootMargin: "-18% 0px -45% 0px" }
        );

        sections.forEach(function (section) { spyObserver.observe(section); });
      }

      // ===== Hero typing =====
      const typingTarget = document.getElementById("typingText");
      if (typingTarget) {
        const words = ["Django Developer", "Web Developer", "Founder @ Qbix Solutions"];
        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function tick() {
          const current = words[wordIndex];

          if (!deleting) {
            typingTarget.textContent = current.slice(0, charIndex + 1);
            charIndex += 1;
            if (charIndex === current.length) {
              deleting = true;
              setTimeout(tick, 1200);
              return;
            }
          } else {
            typingTarget.textContent = current.slice(0, charIndex - 1);
            charIndex -= 1;
            if (charIndex === 0) {
              deleting = false;
              wordIndex = (wordIndex + 1) % words.length;
            }
          }

          setTimeout(tick, deleting ? 45 : 85);
        }

        tick();
      }

      // ===== Reveal + stagger + progress animation =====
      const revealItems = Array.from(document.querySelectorAll(".reveal"));
      const staggerGroups = [
        ".skill-card",
        ".project-card",
        ".edu-card",
        ".timeline-item"
      ];

      staggerGroups.forEach(function (selector) {
        document.querySelectorAll(selector).forEach(function (item, index) {
          item.style.transitionDelay = (index * 100) + "ms";
        });
      });

      if (reducedMotion || !("IntersectionObserver" in window)) {
        revealItems.forEach(function (item) { item.classList.add("show"); });
      } else {
        const revealObserver = new IntersectionObserver(
          function (entries, obs) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("show");
              obs.unobserve(entry.target);
            });
          },
          { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
        );

        revealItems.forEach(function (item) { revealObserver.observe(item); });
      }

      const skillsSection = document.getElementById("skills");
      const progressBars = document.querySelectorAll(".progress-fill");
      let skillsAnimated = false;

      function animateSkillBars() {
        if (skillsAnimated) return;
        skillsAnimated = true;
        progressBars.forEach(function (bar) {
          const width = bar.getAttribute("data-width") || "0";
          bar.style.width = width + "%";
        });
      }

      if (!reducedMotion && "IntersectionObserver" in window && skillsSection) {
        const skillsObserver = new IntersectionObserver(function (entries, obs) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            animateSkillBars();
            obs.unobserve(entry.target);
          });
        }, { threshold: 0.35 });

        skillsObserver.observe(skillsSection);
      } else {
        animateSkillBars();
      }

      // ===== 3D tilt effect (desktop only) =====
      if (!isTouchDevice && !reducedMotion) {
        document.querySelectorAll(".tilt-card").forEach(function (card) {
          card.addEventListener("mousemove", function (event) {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;
            const rotX = (0.5 - y) * 8;
            const rotY = (x - 0.5) * 10;
            card.style.transform = "perspective(900px) rotateX(" + rotX.toFixed(2) + "deg) rotateY(" + rotY.toFixed(2) + "deg) translateY(-4px)";
          }, { passive: true });

          card.addEventListener("mouseleave", function () {
            card.style.transform = "";
          });
        });
      }

      // ===== Custom cursor (desktop only) =====
      const cursorDot = document.getElementById("cursorDot");
      const cursorRing = document.getElementById("cursorRing");

      if (!isTouchDevice && !reducedMotion && cursorDot && cursorRing) {
        document.body.classList.add("cursor-enabled");

        let x = window.innerWidth / 2;
        let y = window.innerHeight / 2;
        let rx = x;
        let ry = y;

        cursorDot.style.opacity = "1";
        cursorRing.style.opacity = "1";

        window.addEventListener("mousemove", function (e) {
          x = e.clientX;
          y = e.clientY;
          cursorDot.style.transform = "translate(" + x + "px," + y + "px)";
        }, { passive: true });

        function ringLoop() {
          rx += (x - rx) * 0.16;
          ry += (y - ry) * 0.16;
          cursorRing.style.transform = "translate(" + rx + "px," + ry + "px)";
          requestAnimationFrame(ringLoop);
        }

        ringLoop();

        document.querySelectorAll("a, button, .btn, input, textarea").forEach(function (el) {
          el.addEventListener("mouseenter", function () {
            cursorRing.classList.add("active");
          });
          el.addEventListener("mouseleave", function () {
            cursorRing.classList.remove("active");
          });
        });
      }

      // ===== Particle network canvas =====
      const canvas = document.getElementById("particleCanvas");
      if (canvas && !reducedMotion) {
        const ctx = canvas.getContext("2d", { alpha: true });
        const hero = document.getElementById("home");

        if (ctx && hero) {
          let particles = [];
          const mobileCount = 30;
          const desktopCount = 70;

          function resizeCanvas() {
            const rect = hero.getBoundingClientRect();
            canvas.width = Math.max(1, Math.floor(rect.width * window.devicePixelRatio));
            canvas.height = Math.max(1, Math.floor(rect.height * window.devicePixelRatio));
            canvas.style.width = rect.width + "px";
            canvas.style.height = rect.height + "px";
            ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
            createParticles();
          }

          function createParticles() {
            const count = window.innerWidth < 768 ? mobileCount : desktopCount;
            particles = Array.from({ length: count }).map(function () {
              const width = canvas.width / window.devicePixelRatio;
              const height = canvas.height / window.devicePixelRatio;
              return {
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                r: Math.random() * 1.7 + 1.1
              };
            });
          }

          function animateParticles() {
            const width = canvas.width / window.devicePixelRatio;
            const height = canvas.height / window.devicePixelRatio;
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i += 1) {
              const p = particles[i];
              p.x += p.vx;
              p.y += p.vy;

              if (p.x < 0 || p.x > width) p.vx *= -1;
              if (p.y < 0 || p.y > height) p.vy *= -1;

              ctx.beginPath();
              ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
              ctx.fillStyle = "rgba(0, 255, 136, 0.75)";
              ctx.fill();
            }

            for (let i = 0; i < particles.length; i += 1) {
              for (let j = i + 1; j < particles.length; j += 1) {
                const a = particles[i];
                const b = particles[j];
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 110) {
                  const alpha = 1 - dist / 110;
                  ctx.beginPath();
                  ctx.moveTo(a.x, a.y);
                  ctx.lineTo(b.x, b.y);
                  ctx.strokeStyle = "rgba(0, 212, 255, " + (alpha * 0.28).toFixed(3) + ")";
                  ctx.lineWidth = 1;
                  ctx.stroke();
                }
              }
            }

            requestAnimationFrame(animateParticles);
          }

          resizeCanvas();
          animateParticles();
          window.addEventListener("resize", resizeCanvas);
        }
      }

      // ===== Ripple on submit button =====
      const rippleTargets = document.querySelectorAll(".ripple-wrap");
      rippleTargets.forEach(function (el) {
        el.addEventListener("click", function (event) {
          const rect = el.getBoundingClientRect();
          const size = Math.max(rect.width, rect.height);
          const ripple = document.createElement("span");
          ripple.className = "ripple";
          ripple.style.width = size + "px";
          ripple.style.height = size + "px";
          ripple.style.left = (event.clientX - rect.left - size / 2) + "px";
          ripple.style.top = (event.clientY - rect.top - size / 2) + "px";
          el.appendChild(ripple);
          setTimeout(function () { ripple.remove(); }, 650);
        });
      });

      // ===== Footer year =====
      const year = document.getElementById("year");
      if (year) {
        year.textContent = new Date().getFullYear();
      }

      // ===== EmailJS =====
      const EMAILJS_PUBLIC_KEY = "GL2Tb5G9TdgRNWC6w";
      const EMAILJS_SERVICE_ID = "service_l5a2nxu";
      const EMAILJS_TEMPLATE_ID = "template_portfolio";

      const form = document.getElementById("contactForm");
      const status = document.getElementById("formStatus");
      const submitBtn = document.getElementById("submitBtn");

      if (form && status && submitBtn) {
        if (window.emailjs && EMAILJS_PUBLIC_KEY !== "YOUR_EMAILJS_PUBLIC_KEY") {
          window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
        }

        form.addEventListener("submit", function (event) {
          event.preventDefault();
          status.classList.remove("error");
          status.textContent = "";

          if (!form.checkValidity()) {
            status.textContent = "Please complete all required fields.";
            status.classList.add("error");
            return;
          }

          const payload = {
            name: form.name.value.trim(),
            email: form.email.value.trim(),
            subject: form.subject.value.trim(),
            message: form.message.value.trim(),
            title: "Portfolio Contact"
          };

          const notConfigured =
            !window.emailjs ||
            EMAILJS_PUBLIC_KEY === "YOUR_EMAILJS_PUBLIC_KEY" ||
            EMAILJS_SERVICE_ID === "YOUR_EMAILJS_SERVICE_ID" ||
            EMAILJS_TEMPLATE_ID === "YOUR_EMAILJS_TEMPLATE_ID";

          if (notConfigured) {
            status.textContent = "EmailJS is not configured. Update key and IDs in this file, or contact directly at ravibhatasana@gmail.com.";
            status.classList.add("error");
            return;
          }

          submitBtn.disabled = true;
          submitBtn.textContent = "Sending...";

          window.emailjs
            .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, payload)
            .then(function () {
              status.textContent = "Message sent successfully. I will get back to you soon.";
              form.reset();
            })
            .catch(function () {
              status.textContent = "Message failed. Please try again or contact via WhatsApp.";
              status.classList.add("error");
            })
            .finally(function () {
              submitBtn.disabled = false;
              submitBtn.textContent = "Send via EmailJS";
            });
        });
      }
    })();