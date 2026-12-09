import type { PluginClientContext } from "@getpaseo/plugin/client";
import { settingsRpc } from "@getpaseo/plugin";
import { createSettingsScreen } from "./client/settings-screen";
import { createThemeController } from "./client/themes";
import { messages } from "./client/translations";
import { proofSettings, proofSettingsSchema } from "./shared/settings";

export default function contribute(client: PluginClientContext) {
  const themes = createThemeController(client);

  client
    .rpc(settingsRpc(proofSettings.id).read, {})
    .then((result) => {
      if (result.status !== "ready") return;
      const parsed = proofSettingsSchema.safeParse(result.values);
      if (parsed.success) themes.apply(parsed.data);
    })
    .catch(() => {});

  const removeScreen = client.addSettingsScreen({
    id: "accent",
    title: messages.message("screenTitle"),
    icon: "Palette",
    Component: createSettingsScreen(themes.apply),
  });

  return () => {
    removeScreen();
    themes.dispose();
  };
}
