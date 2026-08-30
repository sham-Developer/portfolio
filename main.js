// --- Smooth Scroll Lenis ---
const lenis = new Lenis({ smooth: true, lerp: 0.11 });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

// --- GSAP Scroll Reveal Animations ---
gsap.registerPlugin(ScrollTrigger);

// Section fade/slide in, reverse only on true scroll-up out
gsap.utils.toArray('section').forEach((section, i) => {
    gsap.fromTo(section,
        { y: 80, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 1,
            delay: i * 0.13 + 0.09,
            ease: "power3.out",
            scrollTrigger: {
                trigger: section,
                start: "top 85%",
                // end omitted for standard reveal UX
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Skills pop in
gsap.fromTo(".skills-list li",
    { scale: 0.75, y: 25, opacity: 0 },
    {
        scale: 1, y: 0, opacity: 1,
        stagger: 0.075, duration: 0.82,
        scrollTrigger: {
            trigger: ".skills-list",
            start: "top 90%",
            toggleActions: "play none none reverse"
        }
    }
);

// Projects grid cards animate in
gsap.utils.toArray('.project-card').forEach((el, i) => {
    gsap.fromTo(el,
        { y: 55, scale: 0.97, opacity: 0 },
        {
            y: 0, scale: 1, opacity: 1,
            delay: i * 0.06,
            duration: 0.80,
            ease: "power3.out",
            scrollTrigger: {
                trigger: el,
                start: "top 92%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Timeline entries
gsap.utils.toArray('.timeline-entry').forEach((el, i) => {
    gsap.fromTo(el,
        { y: 42, opacity: 0 },
        {
            y: 0, opacity: 1,
            delay: i * 0.08, duration: 0.7,
            scrollTrigger: {
                trigger: el,
                start: "top 93%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Contact links
gsap.fromTo(".contact-panel a",
    { y: 32, opacity: 0 },
    {
        y: 0, opacity: 1,
        stagger: 0.09,
        duration: 0.74,
        scrollTrigger: {
            trigger: ".contact-panel",
            start: "top 88%",
            toggleActions: "play none none reverse"
        }
    }
);

// Nav "active" state on click
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener('click', function () {
        document.querySelectorAll("nav a").forEach(a => a.classList.remove('active'));
        link.classList.add('active');
    });
});
