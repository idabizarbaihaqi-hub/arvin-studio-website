import { type SFSymbol, SymbolView } from "expo-symbols";

import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

/** A system symbol in the app's gold, or muted for chevrons and quiet marks. */
export function Icon({ name, size = 22, tone = "primary" }: { name: SFSymbol; size?: number; tone?: "primary" | "muted" | "foreground" }) {
  const colors = useThemeColors();
  const tint = tone === "primary" ? colors.primary : tone === "muted" ? colors.mutedForeground : colors.foreground;
  return <SymbolView {...symbolProps(name)} size={size} tintColor={tint} />;
}
