"use strict";

(() => {
    const button = document.getElementById("download-svg");
    const source = document.getElementById("svg-link");
    const status = document.getElementById("download-status");
    const mediaPattern = /media\/[a-f0-9]{64}\.(?:jpg|png)\b/g;

    function readDataUrl(blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(blob);
        });
    }

    async function fetchAsset(url) {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Asset request failed (" + response.status + ")");
        }
        return response;
    }

    button.addEventListener("click", async () => {
        if (source.hidden || !source.hasAttribute("href") || button.disabled) {
            return;
        }
        const assetUrl = new URL(source.href);
        button.disabled = true;
        status.textContent = "이미지를 포함한 SVG 파일을 준비하고 있습니다.";
        try {
            const artwork = await (await fetchAsset(assetUrl)).text();
            const encodedImages = new Map();
            for (const path of new Set(artwork.match(mediaPattern))) {
                const response = await fetchAsset(new URL(path, assetUrl));
                const mime = path.endsWith(".jpg") ? "image/jpeg" : "image/png";
                encodedImages.set(path, await readDataUrl(new Blob([await response.blob()], { type: mime })));
            }
            const svg = artwork.replace(mediaPattern, (path) => encodedImages.get(path));
            const blob = new Blob([svg], { type: "image/svg+xml" });
            const download = document.createElement("a");
            download.href = URL.createObjectURL(blob);
            download.download = assetUrl.pathname.split("/").pop();
            document.body.append(download);
            download.click();
            download.remove();
            setTimeout(() => URL.revokeObjectURL(download.href), 60000);
            status.textContent = "SVG 파일을 준비했습니다.";
        } catch (error) {
            status.textContent = "SVG 파일을 준비하지 못했습니다. 다시 시도해 주세요.";
            console.error(error);
        } finally {
            button.disabled = false;
        }
    });
})();
