/* ============================================================
   Personal Website - JS Interaction Layer
   Features: navbar scroll, smooth scroll, mobile menu,
             skill bars animation, scroll reveal, particles,
             dark mode toggle, back-to-top
   ============================================================ */

(function () {
    "use strict";

    // ---------- DOM References ----------
    var navbar = document.getElementById("navbar");
    var navToggle = document.getElementById("navToggle");
    var navMenu = document.getElementById("navMenu");
    var themeToggle = document.getElementById("themeToggle");
    var backToTop = document.getElementById("backToTop");
    var navLinks = document.querySelectorAll(".nav-link");
    var skillFills = document.querySelectorAll(".skill-fill");
    var skillItems = document.querySelectorAll(".skill-item");
    var workCards = document.querySelectorAll(".work-card");
    var sections = document.querySelectorAll(".section, .hero");

    // ---------- 1. Navbar Scroll Effect ----------
    var lastScroll = 0;

    function onScroll() {
        var scrollY = window.pageYOffset || document.documentElement.scrollTop;

        // Toggle .scrolled class
        if (scrollY > 60) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // Back to top visibility
        if (scrollY > 500) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }

        // Active nav link based on scroll position
        updateActiveLink(scrollY);

        lastScroll = scrollY;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // ---------- 2. Active Nav Link on Scroll ----------
    function updateActiveLink(scrollY) {
        var current = "";
        for (var i = 0; i < sections.length; i++) {
            var section = sections[i];
            var sectionTop = section.offsetTop - 100;
            if (scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        }

        for (var j = 0; j < navLinks.length; j++) {
            navLinks[j].classList.remove("active");
            if (navLinks[j].getAttribute("href") === "#" + current) {
                navLinks[j].classList.add("active");
            }
        }
    }

    // ---------- 3. Smooth Scroll & Close Mobile Menu ----------
    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener("click", function (e) {
            e.preventDefault();
            var targetId = this.getAttribute("href");
            var target = document.querySelector(targetId);
            if (target) {
                var offset = target.offsetTop - 64;
                window.scrollTo({ top: offset, behavior: "smooth" });
            }
            // Close mobile menu
            navMenu.classList.remove("open");
            navToggle.classList.remove("active");
        });
    }

    // Hero button smooth scroll
    var heroBtn = document.querySelector(".hero-btn");
    if (heroBtn) {
        heroBtn.addEventListener("click", function (e) {
            e.preventDefault();
            var targetId = this.getAttribute("href");
            var target = document.querySelector(targetId);
            if (target) {
                var offset = target.offsetTop - 64;
                window.scrollTo({ top: offset, behavior: "smooth" });
            }
        });
    }

    // ---------- 4. Mobile Menu Toggle ----------
    navToggle.addEventListener("click", function () {
        navMenu.classList.toggle("open");
        navToggle.classList.toggle("active");
    });

    // ---------- 5. Back to Top ----------
    backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // ---------- 6. Skill Bars Animation ----------
    var skillsAnimated = false;

    function animateSkills() {
        if (skillsAnimated) return;
        var skillsSection = document.getElementById("skills");
        if (!skillsSection) return;

        var rect = skillsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.75) {
            skillsAnimated = true;
            for (var i = 0; i < skillFills.length; i++) {
                (function (el, delay) {
                    setTimeout(function () {
                        el.style.width = el.getAttribute("data-width") + "%";
                        el.classList.add("animated");
                    }, delay);
                })(skillFills[i], i * 150);
            }
        }
    }

    window.addEventListener("scroll", animateSkills, { passive: true });

    // ---------- 7. Scroll Reveal (skill items & work cards) ----------
    function revealElements() {
        var items = document.querySelectorAll(".skill-item:not(.revealed), .work-card:not(.revealed)");
        for (var i = 0; i < items.length; i++) {
            var rect = items[i].getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.85) {
                (function (el, delay) {
                    setTimeout(function () {
                        el.classList.add("revealed");
                    }, delay);
                })(items[i], i * 100);
            }
        }
    }

    window.addEventListener("scroll", revealElements, { passive: true });
    revealElements();

    // ---------- 8. Dark / Light Theme Toggle ----------
    var storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
        document.documentElement.setAttribute("data-theme", storedTheme);
        updateThemeIcon(storedTheme);
    }

    themeToggle.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme");
        var next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
        updateThemeIcon(next);
    });

    function updateThemeIcon(theme) {
        var icon = themeToggle.querySelector(".theme-icon");
        if (icon) {
            icon.textContent = theme === "dark" ? "\u263D" : "\u2600";
        }
    }

    // ---------- 9. Particle Canvas (Aurora Effect) ----------
    var canvas = document.getElementById("particles");
    if (!canvas || !canvas.getContext) return;

    var ctx = canvas.getContext("2d");
    var dpr = window.devicePixelRatio || 1;
    var particles = [];
    var auroraColors = ["#22d3ee", "#34d399", "#a78bfa", "#2dd4bf", "#38bdf8"];
    var animId;

    function resizeCanvas() {
        var hero = document.querySelector(".hero");
        if (!hero) return;
        var rect = hero.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        canvas.style.width = rect.width + "px";
        canvas.style.height = rect.height + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createParticles() {
        particles.length = 0;
        var w = window.innerWidth;
        var baseCount = w < 480 ? 28 : w < 960 ? 40 : 70;

        for (var i = 0; i < baseCount; i++) {
            particles.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                r: 1 + Math.random() * 2.2,
                alpha: 0.1 + Math.random() * 0.28,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                color: auroraColors[(Math.random() * auroraColors.length) | 0]
            });
        }
    }

    function drawParticles() {
        var hero = document.querySelector(".hero");
        if (!hero) return;
        var rect = hero.getBoundingClientRect();
        ctx.clearRect(0, 0, rect.width, rect.height);

        for (var i = 0; i < particles.length; i++) {
            var p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < -20) p.x = rect.width + 20;
            if (p.x > rect.width + 20) p.x = -20;
            if (p.y < -20) p.y = rect.height + 20;
            if (p.y > rect.height + 20) p.y = -20;

            ctx.beginPath();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
        }

        animId = requestAnimationFrame(drawParticles);
    }

    var resizeTimeout;
    window.addEventListener("resize", function () {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function () {
            resizeCanvas();
            createParticles();
        }, 160);
    });

    resizeCanvas();
    createParticles();
    drawParticles();

})();
