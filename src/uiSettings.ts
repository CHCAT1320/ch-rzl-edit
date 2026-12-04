import { reactive, watch } from "vue";

export type UiTheme = "dark" | "light";
export type UiLayout = "left" | "classic";

interface UiSettingsState {
  theme: UiTheme;
  layout: UiLayout;
}

const STORAGE_KEY = "ch-rzl-edit:ui";

function load(): UiSettingsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UiSettingsState>;
      return {
        theme: parsed.theme === "light" ? "light" : "dark",
        layout: parsed.layout === "classic" ? "classic" : "left",
      };
    }
  } catch {
    /* private mode or corrupted value: fall through to defaults */
  }
  return { theme: "dark", layout: "left" };
}

export const ui = reactive<UiSettingsState>(load());

function apply(): void {
  const root = document.documentElement;
  root.dataset.theme = ui.theme;
  root.dataset.layout = ui.layout;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: ui.theme, layout: ui.layout }));
  } catch {
    /* storage is optional */
  }
  // The canvas is sized from its bounding box, so a layout change needs a redraw.
  window.dispatchEvent(new Event("resize"));
}

export function setTheme(theme: UiTheme): void {
  ui.theme = theme;
}

export function setLayout(layout: UiLayout): void {
  ui.layout = layout;
}

watch(() => [ui.theme, ui.layout], apply, { immediate: true });
