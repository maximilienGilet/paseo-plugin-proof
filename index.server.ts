import type { PluginServerContext } from "@getpaseo/plugin/server";
import { proofSettings } from "./shared/settings";

export default function contribute(server: PluginServerContext) {
  server.registerSettings(proofSettings);
  return () => {};
}
