import { defineTranslations } from "@getpaseo/plugin/client";

export const messages = defineTranslations({
  resources: {
    en: {
      screenTitle: "Accent",
      darkTitle: "Dark mode accent",
      lightTitle: "Light mode accent",
      accent: {
        neutral_dark: "White",
        neutral_light: "Black",
        red: "Red",
        mauve: "Mauve",
        blue: "Blue",
        teal: "Teal",
        green: "Sage",
        ochre: "Ochre",
      },
    },
    fr: {
      screenTitle: "Accent",
      darkTitle: "Accent en mode sombre",
      lightTitle: "Accent en mode clair",
      accent: {
        neutral_dark: "Blanc",
        neutral_light: "Noir",
        red: "Rouge",
        mauve: "Mauve",
        blue: "Bleu",
        teal: "Teal",
        green: "Sauge",
        ochre: "Ocre",
      },
    },
  },
});
