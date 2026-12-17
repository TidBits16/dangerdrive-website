const admin = document.querySelector(".admin");
const summary = admin.querySelector("summary");
const menu = document.querySelector("#admin-menu");

const phoneLayout = window.matchMedia("(max-width: 640px)");

function links() {
    return [...menu.querySelectorAll("a")];
}

function placeMenu() {
    if (!phoneLayout.matches) {
        document.documentElement.style.removeProperty("--menu-top");
        return;
    }

    const bottom = document.querySelector(".topbar").getBoundingClientRect().bottom;
    document.documentElement.style.setProperty("--menu-top", `${Math.round(bottom + 8)}px`);
}

placeMenu();
summary.addEventListener("pointerdown", placeMenu);
window.addEventListener("resize", placeMenu);

admin.addEventListener("toggle", () => {
    if (admin.open) {
        placeMenu();
    }
});

summary.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown") {
        return;
    }
    event.preventDefault();
    admin.open = true;
    links()[0]?.focus();
});

menu.addEventListener("keydown", (event) => {
    const items = links();
    const index = items.indexOf(document.activeElement);

    if (event.key === "Escape") {
        admin.open = false;
        summary.focus();
        return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const next = (index + direction + items.length) % items.length;
        items[next]?.focus();
    }
});

document.addEventListener("click", (event) => {
    if (!admin.open || admin.contains(event.target)) {
        return;
    }
    admin.open = false;
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && admin.open) {
        admin.open = false;
        summary.focus();
    }
});

document.addEventListener("focusin", (event) => {
    if (!admin.open || admin.contains(event.target)) {
        return;
    }
    admin.open = false;
});
