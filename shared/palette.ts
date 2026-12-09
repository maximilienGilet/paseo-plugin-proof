export type Mode = "dark" | "light";

export const accentKeys = ["neutral", "red", "mauve", "blue", "teal", "green", "ochre"] as const;
export type AccentKey = (typeof accentKeys)[number];

export const accents: Record<Mode, Record<AccentKey, string>> = {
  dark: {
    neutral: "#ECE9E2",
    red: "#B04A43",
    mauve: "#B09ABB",
    blue: "#8CA7BD",
    teal: "#86B3AA",
    green: "#9FB38F",
    ochre: "#C9AC78",
  },
  light: {
    neutral: "#171614",
    red: "#913832",
    mauve: "#6F4F7C",
    blue: "#3F6481",
    teal: "#2F6B63",
    green: "#4F6E47",
    ochre: "#85601F",
  },
};

export const baseColors = {
  dark: {
    background: "#101010",
    foreground: "#D8D5CE",
    raised: "#302F2B",
    control: "#343330",
    border: "#343330",
    mutedForeground: "#8F8D86",
    ring: "#4A4843",
    sidebar: "#101010",
    sidebarHover: "#302F2B",
    sidebarSelected: "#4A4843",
    surface3: "#343330",
    surface4: "#4A4843",
    foregroundExtraMuted: "#7E7C77",
  },
  light: {
    background: "#F2F0EA",
    foreground: "#292826",
    raised: "#E2DFD8",
    control: "#E2DFD8",
    border: "#D3D0C8",
    mutedForeground: "#5C5954",
    ring: "#BDBAB2",
    sidebar: "#F2F0EA",
    sidebarHover: "#E2DFD8",
    sidebarSelected: "#D3D0C8",
    surface3: "#D3D0C8",
    surface4: "#BDBAB2",
    foregroundExtraMuted: "#6E6B65",
  },
} satisfies Record<Mode, Record<string, string>>;
