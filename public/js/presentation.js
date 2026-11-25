"use strict";

const deck = document.getElementById("deck");
const slides = Array.from(deck.querySelectorAll(".slide"));
const picker = document.getElementById("slide-picker");
const previous = document.getElementById("previous");
const next = document.getElementById("next");
const project = document.getElementById("project");
const status = document.getElementById("slide-status");
let current = 0;

function showSlide(index, updateAddress = true) {
    if (index < 0 || index >= slides.length) return;
    current = index;
    slides.forEach((slide, position) => { slide.hidden = position !== current; });
    const active = slides[current];
    picker.value = active.id;
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    status.textContent = active.querySelector("h2").textContent;
    if (updateAddress) history.replaceState(null, "", "#" + active.id);
}

function readAddress() {
    const index = slides.findIndex(slide => "#" + slide.id === location.hash);
    showSlide(index < 0 ? 0 : index, false);
}

previous.addEventListener("click", () => showSlide(current - 1));
next.addEventListener("click", () => showSlide(current + 1));
picker.addEventListener("change", () => showSlide(picker.selectedIndex));
window.addEventListener("hashchange", readAddress);
document.addEventListener("keydown", event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.target.closest("select, input, textarea, [contenteditable='true']")) return;
    const destinations = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: slides.length - 1 };
    if (Object.hasOwn(destinations, event.key)) {
        event.preventDefault();
        showSlide(destinations[event.key]);
    }
});

if (document.fullscreenEnabled && deck.requestFullscreen) {
    project.hidden = false;
    project.addEventListener("click", async () => {
        try {
            await deck.requestFullscreen();
            deck.focus({ preventScroll: true });
        } catch {
            status.textContent = "이 브라우저에서는 전체 화면을 열 수 없습니다.";
        }
    });
    deck.addEventListener("click", event => {
        if (document.fullscreenElement !== deck) return;
        showSlide(current + (event.clientX < deck.clientWidth / 2 ? -1 : 1));
    });
}

let touchStart = null;
deck.addEventListener("touchstart", event => {
    touchStart = event.touches.length === 1 && event.target.matches(".slide-image") ? event.touches[0] : null;
}, { passive: true });
deck.addEventListener("touchcancel", () => { touchStart = null; }, { passive: true });
deck.addEventListener("touchend", event => {
    if (!touchStart || event.changedTouches.length !== 1) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touchStart.clientX;
    const dy = end.clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (event.cancelable) event.preventDefault();
        showSlide(current + (dx < 0 ? 1 : -1));
    }
}, { passive: false });

readAddress();
document.querySelector(".deck-controls").hidden = false;
