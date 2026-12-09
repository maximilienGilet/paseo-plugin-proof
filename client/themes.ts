import type { PluginClientContext } from "@getpaseo/plugin/client";
import { Appearance } from "react-native";
import { accents, baseColors, type Mode } from "../shared/palette";
import { defaultProofSettings, type ProofSettings } from "../shared/settings";

function colorsFor(mode: Mode, settings: ProofSettings) {
  const key = mode === "dark" ? settings.darkAccent : settings.lightAccent;
  return { ...baseColors[mode], accent: accents[mode][key] };
}

function systemMode(): Mode {
  return Appearance.getColorScheme() === "light" ? "light" : "dark";
}

export function createThemeController(client: PluginClientContext) {
  let settings = defaultProofSettings;
  let removers: Array<() => void | Promise<void>> = [];

  const register = () => {
    removers.forEach((remove) => remove());
    const auto = systemMode();
    removers = [
      client.addTheme({ id: "proof", name: "Proof", appearance: auto, colors: colorsFor(auto, settings) }),
      client.addTheme({ id: "proof-dark", name: "Proof Dark", appearance: "dark", colors: colorsFor("dark", settings) }),
      client.addTheme({ id: "proof-light", name: "Proof Light", appearance: "light", colors: colorsFor("light", settings) }),
    ];
  };

  register();
  const subscription = Appearance.addChangeListener(register);

  return {
    apply(next: ProofSettings) {
      if (next.darkAccent === settings.darkAccent && next.lightAccent === settings.lightAccent) return;
      settings = next;
      register();
    },
    dispose() {
      subscription.remove();
      removers.forEach((remove) => remove());
      removers = [];
    },
  };
}
