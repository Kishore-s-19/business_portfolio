import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/**
 * GSAP animation engine — exact reference.js triggers restored.
 * Device showcase uses position:sticky + clip-path:inset(0), NOT viewport clipping.
 * No GSAP scrub needed for internal device scrolling — the sticky mechanism handles it.
 */
export function initGsapAnimations() {
  const ctx = gsap.context(() => {
    gsap.set(".content", { opacity: 1 });

    // Animation definitions matching reference.js lines 417-428
    const anim = gsap.from(".title", { opacity: 0, y: -100, duration: 0.2, paused: true });
    const anim2 = gsap.from(".m1", { opacity: 0, x: -100, duration: 0.2, paused: true });
    const anim3 = gsap.from(".m2", { opacity: 0, x: 100, duration: 0.2, paused: true });
    const anim4 = gsap.from(".m3", { opacity: 0, x: -100, duration: 0.2, paused: true });
    const anim5 = gsap.from(".mac", { y: 100, opacity: 0, duration: 0.3, paused: true });
    const anim51 = gsap.from(".mobile", { y: 100, opacity: 0, duration: 0.3, paused: true });
    // Hide mobile initially so it only appears when trigger fires
    gsap.set(".mobile", { opacity: 0 });
    const anim6 = gsap.from("#pe1", { y: -100, opacity: 0, duration: 0.5, paused: true });
    const anim7 = gsap.from(".sec3", { scale: 0.6, y: 100, opacity: 0.4, duration: 0.4, paused: true });
    const anim8 = gsap.to(".ens", { scale: 0.9, y: -80, opacity: 0.9, duration: 0.5, paused: true });
    const anim9 = gsap.from("#solu", { scale: 2, y: 40, opacity: 0, duration: 0.5, paused: true });
    const faq = gsap.from(".faq1 p", { y: 100, ease: "power4.out", delay: 0.2, opacity: 0, skewY: 7, stagger: { amount: 0.3 }, paused: true });
    const anal = gsap.from(".yo p", { y: 100, ease: "power4.out", delay: 0.2, opacity: 0, skewY: 7, stagger: { amount: 0.3 }, paused: true });

    const setTitleClass = (cls) => {
      const titleEl = document.querySelector(".title");
      if (titleEl) {
        titleEl.classList.remove("title1", "title2", "title3", "title4", "title5");
        if (cls) titleEl.classList.add(cls);
      }
    };

    const setNavActive = (idx) => {
      const links = document.querySelectorAll(".men a.item");
      links.forEach((l, i) => {
        if (i === idx) {
          l.classList.add("active", "select");
        } else {
          l.classList.remove("active", "select");
        }
      });
    };

    // === ScrollTrigger bindings — exact reference.js lines 444-534 ===

    // sec2 -> title appears + title1
    ScrollTrigger.create({
      trigger: ".sec2",
      start: "top 50%",
      onEnter: () => { anim.play(); setTitleClass("title1"); },
      onLeaveBack: () => { anim.reverse(); setTitleClass(null); }
    });

    // sec2 -> m1 speech bubble
    ScrollTrigger.create({
      trigger: ".sec2",
      start: "top 50%",
      onEnter: () => anim2.play()
    });

    // sec2 -> m2 speech bubble
    ScrollTrigger.create({
      trigger: ".sec2",
      start: "top 40%",
      onEnter: () => anim3.play()
    });

    // sec2 -> m3 speech bubble
    ScrollTrigger.create({
      trigger: ".sec2",
      start: "top 30%",
      onEnter: () => anim4.play()
    });

    // sec2 -> reset all on scroll back
    ScrollTrigger.create({
      trigger: ".sec2",
      start: "top bottom",
      onLeaveBack: () => { anim.reverse(); anim2.pause(0); anim3.pause(0); anim4.pause(0); }
    });

    // sec2 scrolled past -> sec3 analysis + title2
    ScrollTrigger.create({
      trigger: ".sec2",
      start: "top -20%",
      onEnter: () => { anal.play(); anim7.play(); setTitleClass("title2"); },
      onLeaveBack: () => { anal.reverse(); anim7.reverse(); setTitleClass("title1"); }
    });

    // sec4 enters -> pe1 slides down, ens contracts, solu expands, title3
    ScrollTrigger.create({
      trigger: ".sec4",
      start: "top 75%",
      onEnter: () => { anim6.play(); anim8.play(); anim9.play(); setTitleClass("title3"); },
      onLeaveBack: () => { anim6.reverse(); anim8.reverse(); anim9.reverse(); setTitleClass("title2"); }
    });

    // .pe scrolled 20% past top -> mac frame + mobile appear, arg1 hide, title4
    ScrollTrigger.create({
      trigger: ".pe",
      start: "20% top",
      onEnter: () => {
        anim5.play(); anim51.play(); setTitleClass("title4");
        document.querySelectorAll(".arg1").forEach(el => el.classList.add("dn"));
      },
      onLeaveBack: () => {
        anim5.reverse(); anim51.reverse(); setTitleClass("title3");
        document.querySelectorAll(".arg1").forEach(el => el.classList.remove("dn"));
      }
    });

    // sec5 -> title hides, nav switches to Projects
    ScrollTrigger.create({
      trigger: ".sec5",
      start: "top 30%",
      onEnter: () => { anim.reverse(); setNavActive(1); },
      onLeaveBack: () => { anim.play(); setNavActive(0); }
    });

    // faq -> faq text reveal, title5
    ScrollTrigger.create({
      trigger: ".faq",
      start: "top 50%",
      onEnter: () => { faq.play(); setTitleClass("title5"); },
      onLeaveBack: () => { faq.reverse(); setTitleClass("title4"); }
    });

    // sec6 -> boutontr active, nav switches to About
    ScrollTrigger.create({
      trigger: ".sec6",
      start: "top 30%",
      onEnter: () => {
        const b = document.getElementById("boutontr");
        if (b) b.classList.add("active");
        setNavActive(2);
      },
      onLeaveBack: () => {
        const b = document.getElementById("boutontr");
        if (b) b.classList.remove("active");
        setNavActive(1);
      }
    });

    // Scroll progress bar
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const myBar = document.getElementById("myBar");
        if (myBar) {
          if (window.innerWidth < 1025) {
            myBar.style.width = `${self.progress * 100}%`;
            myBar.style.height = "100%";
          } else {
            myBar.style.height = `${self.progress * 100}%`;
            myBar.style.width = "100%";
          }
        }
      }
    });
  });

  return () => ctx.revert();
}

// ScrollTo helpers
export function scrollToHero() {
  gsap.to(window, { duration: 1, scrollTo: { y: ".sec1" }, ease: "power2.inOut" });
}

export function scrollToScenario() {
  gsap.to(window, { duration: 1, scrollTo: { y: "#sec2" }, ease: "power2.inOut" });
}

export function scrollToProjects() {
  gsap.to(window, { duration: 1, scrollTo: "#realisation", ease: "power2.inOut" });
}

export function scrollToAbout() {
  gsap.to(window, { duration: 1, scrollTo: { y: ".sec6" }, ease: "power2.inOut" });
}
