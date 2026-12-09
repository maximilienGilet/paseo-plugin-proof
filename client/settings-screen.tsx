import { type PluginSurfaceProps, useSettings, useTranslation } from "@getpaseo/plugin/client";
import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { accentKeys, accents, type AccentKey, type Mode } from "../shared/palette";
import { proofSettings, type ProofSettings } from "../shared/settings";
import { messages } from "./translations";

const fields: Record<Mode, keyof ProofSettings> = { dark: "darkAccent", light: "lightAccent" };

function labelKey(key: AccentKey, mode: Mode) {
  return key === "neutral" ? (`accent.neutral_${mode}` as const) : (`accent.${key}` as const);
}

export function createSettingsScreen(onChange: (settings: ProofSettings) => void) {
  return function ProofSettingsScreen({ theme, layout }: PluginSurfaceProps) {
    const { t } = useTranslation(messages);
    const state = useSettings(proofSettings);
    const values = state.status === "ready" ? state.values : null;

    useEffect(() => {
      if (values) onChange(values);
    }, [values]);

    const select = (mode: Mode, key: AccentKey) => {
      if (state.status !== "ready" || !values) return;
      const next = { ...values, [fields[mode]]: key };
      onChange(next);
      void state.save(next, state.revision);
    };

    const { colors } = theme;
    const titles: Record<Mode, string> = { dark: t("darkTitle"), light: t("lightTitle") };
    return (
      <View style={{ padding: layout.compact ? 16 : 24, gap: 24, backgroundColor: colors.surface0 }}>
        {state.status === "error" || state.status === "invalid" ? (
          <Text style={{ color: colors.statusDanger }}>{state.error}</Text>
        ) : null}
        {(["dark", "light"] as const).map((mode) => (
          <View key={mode} style={{ gap: 12 }}>
            <Text style={{ color: colors.foreground, fontSize: 15, fontWeight: "600" }}>{titles[mode]}</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
              {accentKeys.map((key) => {
                const selected = values?.[fields[mode]] === key;
                const label = t(labelKey(key, mode));
                return (
                  <Pressable
                    key={key}
                    accessibilityRole="radio"
                    accessibilityState={{ selected, disabled: !values }}
                    accessibilityLabel={`${titles[mode]}: ${label}`}
                    disabled={!values}
                    onPress={() => select(mode, key)}
                    style={{ alignItems: "center", gap: 6, width: 56 }}
                  >
                    <View
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 18,
                        backgroundColor: accents[mode][key],
                        borderWidth: 2,
                        borderColor: selected ? colors.foreground : colors.border,
                      }}
                    />
                    <Text style={{ color: selected ? colors.foreground : colors.foregroundMuted, fontSize: 12 }}>
                      {label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}
        {state.saveError ? <Text style={{ color: colors.statusDanger }}>{state.saveError}</Text> : null}
      </View>
    );
  };
}
