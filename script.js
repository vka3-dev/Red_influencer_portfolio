const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}
document.getElementById('year').textContent = new Date().getFullYear();


// Scroll-triggered reveals. Content remains visible if JS/IntersectionObserver
// is unavailable, and reduced-motion preferences are respected.
(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  const revealGroups = [
    { selector: '.section-label, .intro-layout > *, .about-image-wrap', mode: 'up' },
    { selector: '.section-heading > *, .services-note', mode: 'up' },
    { selector: '.growth-copy, .growth-visual, .growth-disclaimer', mode: 'up' },
    { selector: '.process-row', mode: 'up', stagger: 90 },
    { selector: '.sample-heading > *, .analytics-board', mode: 'up' },
    { selector: '.analytics-metrics > div', mode: 'up', stagger: 85 },
    { selector: '.fit-layout > *', mode: 'up' },
    { selector: '.contact-layout > *, .footer > *', mode: 'up' }
  ];

  const targets = new Set();
  revealGroups.forEach(group => {
    document.querySelectorAll(group.selector).forEach((element, index) => {
      if (element.closest('.hero')) return;
      element.classList.add('reveal-on-scroll');
      if (group.mode === 'left') element.classList.add('reveal-from-left');
      if (group.mode === 'right') element.classList.add('reveal-from-right');
      if (group.stagger) element.style.setProperty('--reveal-delay', `${index * group.stagger}ms`);
      targets.add(element);
    });
  });

  // Reveal each service card in a short sequence as its grid enters view.
  document.querySelectorAll('.service-card').forEach((element, index) => {
    element.classList.add('reveal-on-scroll');
    element.style.setProperty('--reveal-delay', `${(index % 4) * 85}ms`);
    targets.add(element);
  });

  if (!('IntersectionObserver' in window)) {
    targets.forEach(element => element.classList.add('is-visible'));
    return;
  }

  root.classList.add('js');
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -45px 0px'
  });

  targets.forEach(element => observer.observe(element));
})();
