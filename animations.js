(function () {
  const prog = document.getElementById("kdProgress");
  if (prog) {
    window.addEventListener("scroll", () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
    });
  }
  if (typeof gsap !== "undefined") {
    if (typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);
    if (document.querySelector(".kd-hero-anim")) {
      gsap.from(".kd-hero-anim", { y: 26, opacity: 0, duration: 0.85, stagger: 0.1, ease: "power3.out", clearProps: "transform" });
    }
    if (typeof ScrollTrigger !== "undefined") {
      document.querySelectorAll(".kd-reveal-group").forEach((grp) => {
        const items = grp.querySelectorAll(".kd-reveal");
        if (!items.length) return;
        gsap.from(items, { scale: 0.96, y: 24, opacity: 0, duration: 0.7, stagger: 0.08, ease: "power2.out", clearProps: "transform", scrollTrigger: { trigger: grp, start: "top 86%", once: true } });
      });
    }
  }
})();
