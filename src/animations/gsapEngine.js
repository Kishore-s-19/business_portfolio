import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/**
 * GSAP animation engine — exact clainworks.com/en/ ScrollTrigger behavior
 * plus synchronized scrolling for both Desktop MacBook (#pe1) and iPhone (#pe2).
 */
export function initGsapAnimations() {
  const ctx = gsap.context(() => {
    gsap.set('.content', { opacity: 1 });

    // Animation definitions matching reference.js
    const anim = gsap.from('.title', { opacity: 0, y: -100, duration: 0.2, paused: true });
    const anim2 = gsap.from('.m1', { opacity: 0, x: -100, duration: 0.2, paused: true });
    const anim3 = gsap.from('.m2', { opacity: 0, x: 100, duration: 0.2, paused: true });
    const anim4 = gsap.from('.m3', { opacity: 0, x: -100, duration: 0.2, paused: true });
    const anim7 = gsap.from('.sec3', { scale: 0.6, y: 100, opacity: 0.4, duration: 0.4, paused: true });
    const anim8 = gsap.to('.ens', { scale: 0.9, y: -80, opacity: 0.9, duration: 0.5, paused: true });
    const anim9 = gsap.from('#solu', { scale: 2, y: 40, opacity: 0, duration: 0.5, paused: true });
    const faq = gsap.from('.faq1 p', {
      y: 100,
      ease: 'power4.out',
      delay: 0.2,
      opacity: 0,
      skewY: 7,
      stagger: { amount: 0.3 },
      paused: true,
    });
    const anal = gsap.from('.yo p', {
      y: 100,
      ease: 'power4.out',
      delay: 0.2,
      opacity: 0,
      skewY: 7,
      stagger: { amount: 0.3 },
      paused: true,
    });

    const setTitleClass = (cls) => {
      const titleEl = document.querySelector('.title');
      if (titleEl) {
        titleEl.classList.remove('title1', 'title2', 'title3', 'title4', 'title5');
        if (cls) titleEl.classList.add(cls);
      }
    };

    const setNavActive = (idx) => {
      window.dispatchEvent(new CustomEvent('nav-active-change', { detail: idx }));
      const links = document.querySelectorAll('.men a.item');
      links.forEach((l, i) => {
        if (i === idx) {
          l.classList.add('active', 'select');
        } else {
          l.classList.remove('active', 'select');
        }
      });
    };

    // sec2 -> title appears + title1
    ScrollTrigger.create({
      trigger: '.sec2',
      start: 'top 50%',
      onEnter: () => {
        anim.play();
        setTitleClass('title1');
      },
      onLeaveBack: () => {
        anim.reverse();
        setTitleClass(null);
      },
    });

    // sec2 -> m1, m2, m3 speech bubbles
    ScrollTrigger.create({
      trigger: '.sec2',
      start: 'top 50%',
      onEnter: () => anim2.play(),
    });
    ScrollTrigger.create({
      trigger: '.sec2',
      start: 'top 40%',
      onEnter: () => anim3.play(),
    });
    ScrollTrigger.create({
      trigger: '.sec2',
      start: 'top 30%',
      onEnter: () => anim4.play(),
    });
    ScrollTrigger.create({
      trigger: '.sec2',
      start: 'top bottom',
      onLeaveBack: () => {
        anim.reverse();
        anim2.pause(0);
        anim3.pause(0);
        anim4.pause(0);
      },
    });

    // sec2 scrolled past -> sec3 analysis + title2
    ScrollTrigger.create({
      trigger: '.sec2',
      start: 'top -20%',
      onEnter: () => {
        anal.play();
        anim7.play();
        setTitleClass('title2');
      },
      onLeaveBack: () => {
        anal.reverse();
        anim7.reverse();
        setTitleClass('title1');
      },
    });

    // Section 4 Device Showcase
    const anim5 = gsap.from('.sec4 .design', { y: 80, opacity: 0, duration: 0.35, paused: true });
    const anim51 = gsap.from('.sec4 .mobile', { y: 80, opacity: 0, duration: 0.35, paused: true });

    // sec4 enter -> ens moves up, solution pops, title3
    ScrollTrigger.create({
      trigger: '.sec4',
      start: 'top 75%',
      onEnter: () => {
        anim5.play();
        anim51.play();
        anim8.play();
        anim9.play();
        setTitleClass('title3');
      },
      onLeaveBack: () => {
        anim5.reverse();
        anim51.reverse();
        anim8.reverse();
        anim9.reverse();
        setTitleClass('title2');
      },
    });

    // Past 25% of sec4 -> title4 ("Finally, I code and publish") and hide floating badges
    ScrollTrigger.create({
      trigger: '.sec4',
      start: '25% top',
      onEnter: () => {
        setTitleClass('title4');
        document.querySelectorAll('.sec4 .arg1').forEach((el) => el.classList.add('dn'));
      },
      onLeaveBack: () => {
        setTitleClass('title3');
        document.querySelectorAll('.sec4 .arg1').forEach((el) => el.classList.remove('dn'));
      },
    });

    // Synchronized desktop webpage scroll inside MacBook screen (#pe1)
    gsap.to('#pe1', {
      y: () => {
        const clip = document.querySelector('.sec4 .mac-screen-clip');
        const img = document.querySelector('#pe1');
        if (!clip || !img) return 0;
        const diff = img.clientHeight - clip.clientHeight;
        return diff > 0 ? -diff : 0;
      },
      ease: 'none',
      scrollTrigger: {
        trigger: '.sec4',
        start: 'top 10%',
        end: 'bottom 90%',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    // Synchronized mobile webpage scroll inside iPhone screen (#pe2)
    gsap.to('#pe2', {
      y: () => {
        const clip = document.querySelector('.sec4 .mobile-screen-clip');
        const img = document.querySelector('#pe2');
        if (!clip || !img) return 0;
        const diff = img.clientHeight - clip.clientHeight;
        return diff > 0 ? -diff : 0;
      },
      ease: 'none',
      scrollTrigger: {
        trigger: '.sec4',
        start: 'top 10%',
        end: 'bottom 90%',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    // Mobile viewport (<=1025px) scrub inside sec4mobile devices
    gsap.to('#pe1m', {
      y: () => {
        const clip = document.querySelector('.sec4mobile .mac-screen-clip');
        const img = document.querySelector('#pe1m');
        if (!clip || !img) return 0;
        const diff = img.clientHeight - clip.clientHeight;
        return diff > 0 ? -diff : 0;
      },
      ease: 'none',
      scrollTrigger: {
        trigger: '.design-mobile',
        start: 'top 70%',
        end: 'bottom 20%',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    gsap.to('#pe2m', {
      y: () => {
        const clip = document.querySelector('.sec4mobile .mobile-screen-clip');
        const img = document.querySelector('#pe2m');
        if (!clip || !img) return 0;
        const diff = img.clientHeight - clip.clientHeight;
        return diff > 0 ? -diff : 0;
      },
      ease: 'none',
      scrollTrigger: {
        trigger: '.mobile-only-frame',
        start: 'top 75%',
        end: 'bottom 25%',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    // faq -> faq text reveal, title5
    ScrollTrigger.create({
      trigger: '.faq',
      start: 'top 50%',
      onEnter: () => {
        faq.play();
        setTitleClass('title5');
      },
      onLeaveBack: () => {
        faq.reverse();
        setTitleClass('title4');
      },
    });

    // sec5 -> title hides, nav switches to Projects
    ScrollTrigger.create({
      trigger: '.sec5',
      start: 'top 30%',
      onEnter: () => {
        anim.reverse();
        setNavActive(1);
      },
      onLeaveBack: () => {
        anim.play();
        setNavActive(0);
      },
    });

    // sec6 -> boutontr active, nav switches to About
    ScrollTrigger.create({
      trigger: '.sec6',
      start: 'top 40%',
      onEnter: () => {
        const b = document.getElementById('boutontr');
        if (b) b.classList.add('active');
        setNavActive(2);
      },
      onLeaveBack: () => {
        const b = document.getElementById('boutontr');
        if (b) b.classList.remove('active');
        setNavActive(1);
      },
    });

    // Top horizontal scroll progress bar matching clainworks.com/en/
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const myBar = document.getElementById('myBar');
        if (myBar) {
          myBar.style.width = `${self.progress * 100}%`;
          myBar.style.height = '4px';
        }
      },
    });
  });

  return () => ctx.revert();
}

// ScrollTo helpers
export function scrollToHero() {
  gsap.to(window, { duration: 1, scrollTo: { y: '.sec1' }, ease: 'power2.inOut' });
}

export function scrollToScenario() {
  gsap.to(window, { duration: 1, scrollTo: { y: '#sec2' }, ease: 'power2.inOut' });
}

export function scrollToProjects() {
  gsap.to(window, { duration: 1, scrollTo: '#realisation', ease: 'power2.inOut' });
}

export function scrollToAbout() {
  gsap.to(window, { duration: 1, scrollTo: { y: '.sec6' }, ease: 'power2.inOut' });
}
