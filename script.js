const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

function activateTab(tabId) {
    tabButtons.forEach((button) => {
        const isActive = button.id === tabId;
        button.setAttribute("aria-selected", isActive ? "true" : "false");
        button.classList.toggle("bg-primary", isActive);
        button.classList.toggle("text-on-primary", isActive);
        button.classList.toggle("bg-surface-container-highest", !isActive);
        button.classList.toggle("text-on-surface-variant", !isActive);
    });

    tabPanels.forEach((panel) => {
        const shouldShow = panel.id === `panel-${tabId.replace("tab-", "")}`;
        panel.classList.toggle("hidden", !shouldShow);
    });
}

tabButtons.forEach((button) => {
    button.addEventListener("click", () => activateTab(button.id));
});

tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "secondary-fixed": "#7be7f9",
                "surface-container": "#1a1919",
                "error-container": "#a70138",
                "on-tertiary-fixed": "#1c0055",
                "outline": "#777575",
                "on-primary-fixed-variant": "#3d267e",
                "primary-fixed": "#b6a0ff",
                "inverse-on-surface": "#565554",
                "background": "#0e0e0e",
                "on-primary-container": "#270969",
                "error": "#ff6e84",
                "secondary-fixed-dim": "#6cd8eb",
                "surface": "#0e0e0e",
                "surface-container-lowest": "#000000",
                "surface-dim": "#0e0e0e",
                "surface-container-highest": "#262626",
                "tertiary": "#a68cff",
                "on-tertiary-fixed-variant": "#4000ad",
                "on-background": "#ffffff",
                "primary-dim": "#a892f0",
                "tertiary-fixed-dim": "#ab93ff",
                "surface-container-low": "#131313",
                "tertiary-container": "#7e51ff",
                "primary-fixed-dim": "#a892f0",
                "primary-container": "#a892f0",
                "inverse-surface": "#fcf8f8",
                "secondary-dim": "#6cd8eb",
                "on-error-container": "#ffb2b9",
                "on-surface": "#ffffff",
                "on-error": "#490013",
                "on-secondary": "#00535e",
                "tertiary-fixed": "#b8a3ff",
                "tertiary-dim": "#7e51ff",
                "on-secondary-fixed": "#003e47",
                "secondary": "#7be7f9",
                "inverse-primary": "#6550a9",
                "surface-tint": "#b6a0ff",
                "surface-bright": "#2c2c2c",
                "on-tertiary-container": "#ffffff",
                "secondary-container": "#006875",
                "on-primary": "#331b74",
                "error-dim": "#d73357",
                "surface-container-high": "#201f1f",
                "on-primary-fixed": "#18004c",
                "on-surface-variant": "#adaaaa",
                "primary": "#b6a0ff",
                "surface-variant": "#262626",
                "on-secondary-fixed-variant": "#005d69",
                "on-tertiary": "#25006b",
                "outline-variant": "#494847",
                "on-secondary-container": "#e9fbff"
            },
            fontFamily: {
                headline: ["Space Grotesk", "sans-serif"],
                body: ["Inter", "sans-serif"],
                label: ["Inter", "sans-serif"]
            }
        }
    }
}