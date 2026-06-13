document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. HANDLING LOADING SCREEN ---
    const loader = document.getElementById("loading-screen");
    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.style.opacity = "0";
            setTimeout(() => loader.style.visibility = "hidden", 600);
        }, 1000); // Gives a smooth 1s showcase of romantic loader
    });

    // --- 2. CANVAS FLOATING HEARTS & PARTICLES BACKGROUND ---
    const canvas = document.getElementById("bg-canvas");
    const ctx = canvas.getContext("2d");
    
    let particlesArray = [];
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class HeartParticle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + Math.random() * 100;
            this.size = Math.random() * 12 + 6;
            this.speedY = Math.random() * 1.5 + 0.5;
            this.speedX = Math.sin(Math.random() * 2) * 0.5;
            this.opacity = Math.random() * 0.6 + 0.2;
        }
        
        update() {
            this.y -= this.speedY;
            this.x += this.speedX;
            if (this.y < -20) {
                this.y = canvas.height + 20;
                this.x = Math.random() * canvas.width;
            }
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = "#ff4d88";
            ctx.beginPath();
            // Vector formula math to draw standard hearts cleanly on HTML5 Canvas
            ctx.moveTo(this.x, this.y + this.size / 4);
            ctx.quadraticCurveTo(this.x, this.y, this.x + this.size / 2, this.y);
            ctx.quadraticCurveTo(this.x + this.size, this.y, this.x + this.size, this.y + this.size / 4);
            ctx.quadraticCurveTo(this.x + this.size, this.y + (this.size * 5) / 8, this.x + (this.size / 2), this.y + this.size);
            ctx.quadraticCurveTo(this.x, this.y + (this.size * 5) / 8, this.x, this.y + this.size / 4);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
    }

    function initParticles() {
        particlesArray = [];
        const particleCount = Math.min(60, Math.floor(window.innerWidth / 20)); 
        for (let i = 0; i < particleCount; i++) {
            particlesArray.push(new HeartParticle());
        }
    }
    initParticles();

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particlesArray.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // --- 3. CUSTOM HEART MOUSE CURSOR ---
    const cursor = document.getElementById("custom-cursor");
    
    document.addEventListener("mousemove", (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    });

    // Cursor interactive expansions on structural anchors/buttons
    const interactiveElements = document.querySelectorAll("a, button, .gallery-item, .flip-card");
    interactiveElements.forEach(elem => {
        elem.addEventListener("mouseenter", () => cursor.classList.add("expand"));
        elem.addEventListener("mouseleave", () => cursor.classList.remove("expand"));
    });

    // --- 4. LIGHT / DARK MODE TOGGLE ---
    const themeToggle = document.getElementById("theme-toggle");
    const currentTheme = localStorage.getItem("theme") || "light";
    
    document.documentElement.setAttribute("data-theme", currentTheme);
    updateThemeIcon(currentTheme);

    themeToggle.addEventListener("click", () => {
        let theme = document.documentElement.getAttribute("data-theme");
        let newTheme = theme === "light" ? "dark" : "light";
        
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector("i");
        if (theme === "dark") {
            icon.className = "fa-solid fa-sun";
        } else {
            icon.className = "fa-solid fa-moon";
        }
    }

    // --- 5. MOBILE HAMBURGER MENU & SCROLL LINKS ---
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

    // --- 6. SCROLL REVEAL & NAVIGATION HIGHLIGHT ---
    const sections = document.querySelectorAll("section");
    const revealElements = document.querySelectorAll(".reveal");

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                
                // Track active navigation links based on visible window sections
                const id = entry.target.getAttribute("id");
                if(id) {
                    navLinks.forEach(link => {
                        link.classList.remove("active");
                        if (link.getAttribute("href") === `#${id}`) {
                            link.classList.add("active");
                        }
                    });
                }
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => scrollObserver.observe(el));
    sections.forEach(sec => scrollObserver.observe(sec));

    // --- 7. GALLERIES LIGHTBOX PREVIEW ---
    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose = document.querySelector(".lightbox-close");

    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            const img = item.querySelector("img");
            const caption = item.querySelector(".gallery-overlay span").innerText;
            lightboxImg.src = img.src;
            lightboxCaption.innerText = caption;
            lightbox.style.display = "flex";
            lightbox.setAttribute("aria-hidden", "false");
        });
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
        if(e.target === lightbox) closeLightbox();
    });

    function closeLightbox() {
        lightbox.style.display = "none";
        lightbox.setAttribute("aria-hidden", "true");
    }

    // --- 8. RELATIONSHIP LOVE COUNTER CALCULATOR ---
    const counterContainer = document.querySelector(".counter-grid");
    const startDateStr = counterContainer.getAttribute("data-start-date");
    const startDate = new Date(startDateStr);

    function updateLoveCounter() {
        const now = new Date();
        const difference = now - startDate;

        // Mathematical absolute calculations for precise calendar steps
        let years = now.getFullYear() - startDate.getFullYear();
        let months = now.getMonth() - startDate.getMonth();
        let days = now.getDate() - startDate.getDate();

        if (days < 0) {
            months--;
            const previousMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += previousMonth.getDate();
        }
        if (months < 0) {
            years--;
            months += 12;
        }

        // Animated Number Injection
        animateValue("years-val", years);
        animateValue("months-val", months);
        animateValue("days-val", days);
    }

    function animateValue(id, targetValue) {
        const obj = document.getElementById(id);
        let startValue = 0;
        let duration = 1500;
        let startTime = null;

        function step(currentTime) {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            obj.innerHTML = Math.floor(progress * (targetValue - startValue) + startValue);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = targetValue;
            }
        }
        window.requestAnimationFrame(step);
    }

    // Trigger calculation when the counter comes fully into user viewport layout
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                updateLoveCounter();
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    counterObserver.observe(counterContainer);

    // --- 9. ROMANTIC QUOTES SLIDER ---
    const slides = document.querySelectorAll(".quote-slide");
    const nextBtn = document.getElementById("next-quote");
    const prevBtn = document.getElementById("prev-quote");
    let currentSlide = 0;
    let quoteInterval;

    function showSlide(index) {
        slides[currentSlide].classList.remove("active");
        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add("active");
    }

    function startQuoteRotation() {
        quoteInterval = setInterval(() => showSlide(currentSlide + 1), 6000);
    }

    nextBtn.addEventListener("click", () => {
        clearInterval(quoteInterval);
        showSlide(currentSlide + 1);
        startQuoteRotation();
    });

    prevBtn.addEventListener("click", () => {
        clearInterval(quoteInterval);
        showSlide(currentSlide - 1);
        startQuoteRotation();
    });

    startQuoteRotation();

    // --- 10. VANILLA AUDIO TRACK PLAYER MANAGEMENT ---
    const playPauseBtn = document.getElementById("play-pause-btn");
    const audio = document.getElementById("romantic-audio");
    const albumArt = document.querySelector(".album-art");
    const equalizer = document.getElementById("equalizer");

    playPauseBtn.addEventListener("click", () => {
        if (audio.paused) {
            audio.play();
            playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            albumArt.classList.add("playing");
            equalizer.classList.add("playing");
        } else {
            audio.pause();
            playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            albumArt.classList.remove("playing");
            equalizer.classList.remove("playing");
        }
    });

    // --- 11. CONTACT FORM WITH SUCCESS ANIMATION PANEL ---
    const loveForm = document.getElementById("love-form");
    const successMsg = document.getElementById("success-message");

    loveForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Simulates an elegant custom loading timeline transition
        const submitBtn = document.getElementById("submit-btn");
        submitBtn.disabled = true;
        submitBtn.innerText = "Sealing Envelope... 💌";

        setTimeout(() => {
            successMsg.classList.add("show");
            loveForm.reset();
            
            // Allow sending another message later if needed
            setTimeout(() => {
                successMsg.classList.remove("show");
                submitBtn.disabled = false;
                submitBtn.innerText = "Send Sealed With a Kiss 💋";
            }, 5000);
        }, 1500);
    });
});