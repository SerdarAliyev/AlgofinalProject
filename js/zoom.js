
document.addEventListener("DOMContentLoaded", () => {

    const image = document.querySelector(".sekil > img");
    if (!image) return;

    const parent = image.parentElement;

    const lens = document.createElement("div");
    lens.className = "zoom-lens";
    parent.appendChild(lens);

    const zoom = 2.5;

    let active = false;
    let lastEvent = null;

    function moveLens(e) {

        if (!active) return;

        const rect = image.getBoundingClientRect();
        const parentRect = parent.getBoundingClientRect();

        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        const y = Math.max(0, Math.min(e.clientY - rect.top, rect.height));

        const width = lens.offsetWidth;
        const height = lens.offsetHeight;

        const left = Math.max(
            0,
            Math.min(
                rect.left - parentRect.left + x - width / 2,
                parentRect.width - width
            )
        );

        const top = Math.max(
            0,
            Math.min(
                rect.top - parentRect.top + y - height / 2,
                parentRect.height - height
            )
        );

        lens.style.left = left + "px";
        lens.style.top = top + "px";

        lens.style.backgroundSize =
            `${rect.width * zoom}px ${rect.height * zoom}px`;

        lens.style.backgroundPosition =
            `${width / 2 - x * zoom}px ${height / 2 - y * zoom}px`;
    }

    image.addEventListener("pointerenter", e => {
        if (e.pointerType !== "mouse") return;

        active = true;
        lens.style.backgroundImage =
            `url("${image.currentSrc || image.src}")`;

        lens.style.display = "block";
        moveLens(e);
    });

    image.addEventListener("pointermove", e => {
        if (!active || e.pointerType !== "mouse") return;

        lastEvent = e;
        moveLens(lastEvent);
    });

    image.addEventListener("pointerleave", () => {
        active = false;
        lens.style.display = "none";
    });

    // Məhsul şəkli dəyişəndə
    new MutationObserver(() => {
        lens.style.backgroundImage =
            `url("${image.currentSrc || image.src}")`;
    }).observe(image, {
        attributes: true,
        attributeFilter: ["src"]
    });

});
