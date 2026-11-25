"use strict";

const byId = (id) => document.getElementById(id);
const pageMenu = byId("page-menu");
const frameMenu = byId("frame-menu");
const canvas = byId("canvas");
const canvasPort = byId("canvas-port");
const transcript = byId("transcript");
const zoomToggle = byId("zoom-toggle");
const svgLink = byId("svg-link");
const routes = new Map();
let pages = [];
let currentPage;
let currentNode;
let overviewObserver;

function anchorId(prefix, id) {
    return prefix + "-" + String(id).replaceAll(":", "-");
}

function pageFragment(page) {
    return "#" + anchorId("page", page.id);
}

function nodeFragment(node) {
    return "#" + anchorId("layer", node.id);
}

function linkItem(container, title, fragment, current) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "menu-item";
    link.href = fragment;
    link.textContent = title;
    if (current) {
        link.setAttribute("aria-current", "page");
    }
    item.append(link);
    container.append(item);
}

function pageButton(id, target) {
    const button = byId(id);
    if (target) {
        button.href = pageFragment(target);
        button.removeAttribute("aria-disabled");
    } else {
        button.removeAttribute("href");
        button.setAttribute("aria-disabled", "true");
    }
}

function updateMenus(page, node) {
    const pageList = byId("page-list");
    const frameList = byId("frame-list");
    const hiddenList = byId("hidden-list");
    pageList.replaceChildren();
    frameList.replaceChildren();
    hiddenList.replaceChildren();
    for (const entry of pages) {
        linkItem(pageList, entry.name, pageFragment(entry), entry === page);
    }
    for (const entry of page.nodes) {
        const target = entry.hidden ? hiddenList : frameList;
        linkItem(target, entry.name, nodeFragment(entry), entry === node);
    }
    byId("page-label").textContent = page.name;
    byId("hidden-layers").hidden = !hiddenList.childElementCount;
    byId("hidden-layers").open = Boolean(node?.hidden);
    const overview = byId("overview-link");
    overview.href = pageFragment(page);
    if (node) {
        overview.removeAttribute("aria-current");
    } else {
        overview.setAttribute("aria-current", "page");
    }
    frameMenu.hidden = !page.nodes.length;
    const index = pages.indexOf(page);
    pageButton("previous-page", pages[index - 1]);
    pageButton("next-page", pages[index + 1]);
}

function artworkRect(node) {
    return {
        node,
        x: node.renderX ?? node.x,
        y: node.renderY ?? node.y,
        width: node.renderWidth ?? node.width,
        height: node.renderHeight ?? node.height
    };
}

function boundsOf(rectangles) {
    const left = Math.min(...rectangles.map((rect) => rect.x));
    const top = Math.min(...rectangles.map((rect) => rect.y));
    const right = Math.max(...rectangles.map((rect) => rect.x + rect.width));
    const bottom = Math.max(...rectangles.map((rect) => rect.y + rect.height));
    return { left, top, width: right - left, height: bottom - top };
}

function svgDocument(node, interactive = false) {
    const object = document.createElement("object");
    object.className = "art-object";
    object.type = "image/svg+xml";
    object.data = node.asset;
    object.tabIndex = interactive ? 0 : -1;
    if (interactive) {
        object.setAttribute("aria-label", node.name);
    } else {
        object.setAttribute("aria-hidden", "true");
    }
    object.addEventListener("load", () => {
        // Embed as a document so local image references inside the SVG can load.
        const svg = object.contentDocument?.documentElement;
        if (svg?.localName === "svg") {
            svg.style.width = "100%";
            svg.style.height = "100%";
            if (interactive) {
                // The exported link hotspots are transparent rectangles with no text.
                for (const link of svg.querySelectorAll("a[href]")) {
                    const href = link.getAttribute("href");
                    if (/^https?:\/\//i.test(href)) {
                        link.setAttribute("target", "_blank");
                        link.setAttribute("rel", "noopener");
                        if (!link.hasAttribute("aria-label") && !link.textContent.trim()) {
                            link.setAttribute("aria-label", href + " (새 탭)");
                        }
                    }
                }
                const focusStyle = svg.ownerDocument.createElementNS(svg.namespaceURI, "style");
                focusStyle.textContent = `
a:focus-visible > rect {
    stroke: #174ed3;
    stroke-width: 3px;
    vector-effect: non-scaling-stroke;
}
`;
                svg.prepend(focusStyle);
            }
        }
    });
    return object;
}

function previewImage(node) {
    const image = document.createElement("img");
    image.className = "art-image";
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
        image.replaceWith(svgDocument(node));
    }, { once: true });
    image.src = node.preview || node.asset.replace(/\.svg$/i, ".webp");
    return image;
}

function setOverviewResolution(nativeSize) {
    overviewObserver?.disconnect();
    overviewObserver = undefined;
    if (currentNode || currentPage === pages[0]) {
        return;
    }
    function showResolution(layer, original) {
        const node = routes.get(layer.hash)?.node;
        if (node && original !== (layer.firstElementChild?.localName === "object")) {
            layer.replaceChildren(original ? svgDocument(node) : previewImage(node));
        }
    }
    if (nativeSize && "IntersectionObserver" in window) {
        // The viewport also accounts for the canvas's horizontal scroll clip.
        overviewObserver = new IntersectionObserver((entries, observer) => {
            if (observer === overviewObserver) {
                for (const { target, isIntersecting } of entries) {
                    showResolution(target, isIntersecting);
                }
            }
        }, { rootMargin: "160px" });
    }
    for (const layer of canvas.children) {
        if (overviewObserver) {
            overviewObserver.observe(layer);
        } else {
            showResolution(layer, nativeSize);
        }
    }
}

function drawCanvas(page, node) {
    const displayed = node ? [node] : page.nodes.filter((entry) => !entry.hidden);
    const drawable = displayed.map(artworkRect).filter((rect) => rect.node.asset && rect.width > 0 && rect.height > 0);
    canvas.replaceChildren();
    canvasPort.style.setProperty("--canvas-background", page.background || "#f4f2ef");
    canvasPort.hidden = !drawable.length;
    byId("empty-state").hidden = Boolean(drawable.length);
    if (!drawable.length) {
        if (node?.hidden) {
            byId("empty-state").textContent = "Figma 원본에서 숨긴 레이어입니다.";
        } else {
            byId("empty-state").textContent = page.nodes.length
                ? "이 화면에 표시할 레이어가 없습니다."
                : "이 Figma 페이지는 비어 있습니다.";
        }
        return;
    }
    const bounds = boundsOf(drawable);
    canvas.style.setProperty("--art-width", bounds.width + "px");
    canvas.style.setProperty("--art-ratio", bounds.width + " / " + bounds.height);
    for (const rect of drawable) {
        const entry = rect.node;
        const layer = document.createElement(node ? "div" : "a");
        layer.className = "art-node";
        layer.style.left = (rect.x - bounds.left) / bounds.width * 100 + "%";
        layer.style.top = (rect.y - bounds.top) / bounds.height * 100 + "%";
        layer.style.width = rect.width / bounds.width * 100 + "%";
        layer.style.height = rect.height / bounds.height * 100 + "%";
        if (!node) {
            layer.href = nodeFragment(entry);
            layer.setAttribute("aria-label", entry.name + " 크게 보기");
            layer.title = entry.name;
        }
        layer.append(node || page === pages[0] ? svgDocument(entry, Boolean(node)) : previewImage(entry));
        canvas.append(layer);
    }
}

function setZoom(nativeSize) {
    canvasPort.dataset.native = String(nativeSize);
    zoomToggle.setAttribute("aria-pressed", String(nativeSize));
    zoomToggle.title = nativeSize ? "화면 폭에 맞추기" : "원본 픽셀 크기로 보기";
    if (nativeSize) {
        canvasPort.tabIndex = 0;
        canvasPort.setAttribute("role", "region");
        canvasPort.setAttribute("aria-label", "원본 크기 작품. 좌우로 이동할 수 있습니다.");
    } else {
        canvasPort.scrollLeft = 0;
        canvasPort.removeAttribute("tabindex");
        canvasPort.removeAttribute("role");
        canvasPort.removeAttribute("aria-label");
    }
    setOverviewResolution(nativeSize);
}

function closeMenus() {
    pageMenu.open = false;
    frameMenu.open = false;
}

function render(moveFocus = false) {
    const route = routes.get(location.hash) || { page: pages[0] };
    const { page, node } = route;
    if (page === currentPage && node === currentNode) {
        return;
    }
    currentPage = page;
    currentNode = node;
    byId("presentation-link").href = node?.presentationSlide
        ? "./presentation.html#slide-" + node.presentationSlide
        : "./presentation.html";
    const heading = node ? page.name + " · " + node.name : page.name;
    const artworkHeading = document.querySelector("#artwork > h1");
    artworkHeading.id = (node ? nodeFragment(node) : pageFragment(page)).slice(1);
    artworkHeading.textContent = heading;
    document.title = heading + " | 상세페이지 분석";
    updateMenus(page, node);
    drawCanvas(page, node);
    setZoom(false);
    const visible = page.nodes.filter((entry) => !entry.hidden);
    const single = node || (visible.length === 1 ? visible[0] : undefined);
    byId("view-tools").hidden = canvasPort.hidden && !single?.asset;
    svgLink.hidden = !single?.asset;
    if (single?.asset) {
        svgLink.href = single.asset;
    } else {
        svgLink.removeAttribute("href");
    }
    transcript.open = false;
    transcript.hidden = !single?.text;
    byId("transcript-copy").textContent = "";
    closeMenus();
    window.scrollTo(0, 0);
    if (moveFocus) {
        byId("artwork").focus({ preventScroll: true });
    }
}

window.addEventListener("hashchange", () => {
    if (!pages.length) {
        return;
    }
    render(true);
});

zoomToggle.addEventListener("click", () => {
    setZoom(canvasPort.dataset.native !== "true");
});

transcript.addEventListener("toggle", () => {
    if (transcript.open) {
        const node = currentNode || currentPage.nodes.find((entry) => !entry.hidden);
        byId("transcript-copy").textContent = node?.text || "";
    }
});

for (const menu of [pageMenu, frameMenu]) {
    menu.addEventListener("toggle", () => {
        if (menu.open) {
            const other = menu === pageMenu ? frameMenu : pageMenu;
            other.open = false;
        }
    });
}

document.addEventListener("click", (event) => {
    if (!pageMenu.contains(event.target) && !frameMenu.contains(event.target)) {
        closeMenus();
    } else if (event.target.closest("a")) {
        closeMenus();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        const openMenu = [pageMenu, frameMenu].find((menu) => menu.open);
        if (openMenu) {
            closeMenus();
            openMenu.querySelector("summary").focus();
        }
        return;
    }
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey || !currentPage) {
        return;
    }
    const offset = event.key === "[" ? -1 : event.key === "]" ? 1 : 0;
    if (offset) {
        const neighbor = pages[pages.indexOf(currentPage) + offset];
        if (neighbor) {
            location.hash = pageFragment(neighbor);
        }
    }
});

byId("skip-link").addEventListener("click", (event) => {
    event.preventDefault();
    byId("artwork").focus();
    byId("artwork").scrollIntoView();
});

async function start() {
    try {
        const response = await fetch("./catalog.json");
        if (!response.ok) {
            throw new Error("Catalog response " + response.status);
        }
        pages = await response.json();
        if (!Array.isArray(pages) || !pages.length) {
            throw new Error("Empty catalog");
        }
        for (const page of pages) {
            routes.set(pageFragment(page), { page });
            for (const node of page.nodes) {
                routes.set(nodeFragment(node), { page, node });
            }
        }
        byId("cover-link").href = pageFragment(pages[0]);
        byId("status").hidden = true;
        byId("viewer-navigation").hidden = false;
        render();
    } catch (error) {
        byId("status").textContent = "작품 목록을 불러오지 못했습니다. 페이지를 새로고침해 주세요.";
        console.error(error);
    }
}

start();
