(() => {
  'use strict';
  const navigation = document.querySelector('.detail-sections');
  if (!navigation) return;
  const links = [...navigation.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  if (!sections.length) return;
  let currentId = '';
  let scheduled = false;
  const updateCurrent = () => {
    scheduled = false;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const readingTop = Math.max(padding, navigation.getBoundingClientRect().bottom) + 2;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top > readingTop) break;
      current = section;
    }
    if (current.id === currentId) return;
    currentId = current.id;
    for (const link of links) {
      if (link.hash === `#${currentId}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  const scheduleUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateCurrent);
  };
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  window.addEventListener('hashchange', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  if (document.fonts) document.fonts.ready.then(scheduleUpdate);
  scheduleUpdate();
})();
