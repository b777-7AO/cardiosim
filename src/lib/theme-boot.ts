export type Theme = "dark" | "light";

export const THEME_KEY = "cardiosim-theme";
export const THEME_COLOR: Record<Theme, string> = { dark: "#000000", light: "#ffffff" };

/** Runs before first paint (see layout.tsx) so a saved light choice never flashes dark. */
export const themeBootScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light"){document.documentElement.dataset.theme="light";var m=document.querySelector('meta[name="theme-color"]');if(m)m.content="${THEME_COLOR.light}"}}catch(e){}`;
