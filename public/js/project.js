"use strict";

// Both original routes remain shareable after introducing the version entrance.
if (document.body.dataset.page === "entrance") {
  const route = window.location.hash;
  if (/^#(?:page|layer)-\d+-\d+$/.test(route)) {
    window.location.replace("./archive.html" + window.location.search + route);
  }
}

const tablist = document.querySelector("[data-mood-tabs]");
if (tablist) {
  const tabs = Array.from(tablist.querySelectorAll("[role=tab]"));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute("aria-controls")));
  const selectTab = (index, moveFocus = false) => {
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (moveFocus) tabs[index].focus();
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(index));
    tab.addEventListener("keydown", event => {
      let target;
      if (event.key === "ArrowRight") target = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") target = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") target = 0;
      if (event.key === "End") target = tabs.length - 1;
      if (target !== undefined) {
        event.preventDefault();
        selectTab(target, true);
      }
    });
  });
  selectTab(0);
  tablist.hidden = false;
}

const navigation = Array.from(document.querySelectorAll(".book-nav a[href^='#']"));
const sections = navigation.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
if (sections.length) {
  const header = document.querySelector(".book-header");
  let currentId = "";
  let scheduled = false;
  const updateCurrent = () => {
    scheduled = false;
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const readingTop = Math.max(padding, header ? header.getBoundingClientRect().bottom : 0) + 2;
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top > readingTop) break;
      current = section;
    }
    if (current.id === currentId) return;
    currentId = current.id;
    navigation.forEach(link => {
      if (link.hash === "#" + currentId) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  const scheduleUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateCurrent);
  };
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  window.addEventListener("hashchange", scheduleUpdate);
  window.addEventListener("pageshow", scheduleUpdate);
  window.addEventListener("load", scheduleUpdate);
  if (document.fonts) document.fonts.ready.then(scheduleUpdate);
  scheduleUpdate();
}
