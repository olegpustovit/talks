import { mergeTheme } from "@talks/slide-engine";

/** Engine chrome (notes, outline, design sheet) in the deck's ink + orange palette. */
export const talkTheme = mergeTheme({
  name: "rebuild-stack",
  colors: {
    bg: "#0b0b0c",
    surface: "#151517",
    fg: "#e9e8e3",
    muted: "#a3a7ab",
    accent: "#ff5a14",
    accentFg: "#0b0b0c",
    border: "#e9e8e3",
  },
  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  monoFontFamily: "'JetBrains Mono', ui-monospace, monospace",
});
