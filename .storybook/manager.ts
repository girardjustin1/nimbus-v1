import { addons } from "storybook/manager-api";
import { nimbusManagerTheme } from "./nimbus-chrome";

// The Nimbus wordmark replaces the Storybook logo; the small label beside it
// (set in manager-head.html) says which Nimbus Storybook this is.
const PRODUCT_TITLE = "Nimbus Design System";

addons.setConfig({
    theme: nimbusManagerTheme(PRODUCT_TITLE),
    // A first-time visitor sees Start Here, Prototypes and Design System open. The process
    // and history (Transition, Reviews, Research) and the archive are kept, and start closed.
    sidebar: { collapsedRoots: ["transition", "reviews", "research", "archive"] },
});

// Storybook titles the tab "<page> ⋅ Storybook". Put the product's name where "Storybook" is,
// and keep it there as you move between stories.
const applyTitle = () => {
    if (document.title.includes(PRODUCT_TITLE)) return;
    const page = document.title.replace(/\s*⋅?\s*Storybook\s*$/, "");
    document.title = page ? `${page} ⋅ ${PRODUCT_TITLE}` : PRODUCT_TITLE;
};
applyTitle();
new MutationObserver(applyTitle).observe(document.querySelector("title")!, { childList: true });
