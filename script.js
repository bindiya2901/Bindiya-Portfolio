// Make sure GSAP & ScrollTrigger exist
gsap.registerPlugin(ScrollTrigger);

/* NAV POP IN */
gsap.from("nav", {
  y: -50,
  opacity: 0,
  duration: 0.8
});

/* HOME PAGE */
if (document.querySelector(".home-hero")) {
  gsap.from(".hero-text > *", {
    y: 40,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8
  });

  gsap.from(".hero-image img", {
    scale: 0.8,
    opacity: 0,
    duration: 1
  });
}

/* ALL GLASS SECTIONS POP IN */
document.querySelectorAll(".glass").forEach(el => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
    },
    y: 50,
    opacity: 0,
    duration: 0.8
  });
});

/* PROJECTS OVERLAP SCROLL */
document.querySelectorAll(".projects .card").forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 90%",
    },
    y: 100,
    opacity: 0,
    duration: 0.8,
    delay: i * 0.2
  });
});
