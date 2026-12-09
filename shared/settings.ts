import { defineSettings } from "@getpaseo/plugin";
import { z } from "zod";
import { accentKeys } from "./palette";

export const proofSettingsSchema = z.object({
  darkAccent: z.enum(accentKeys).default("neutral"),
  lightAccent: z.enum(accentKeys).default("neutral"),
});

export type ProofSettings = z.infer<typeof proofSettingsSchema>;

export const defaultProofSettings: ProofSettings = { darkAccent: "neutral", lightAccent: "neutral" };

export const proofSettings = defineSettings({
  id: "accent",
  scope: "host",
  version: 1,
  schema: proofSettingsSchema,
});
