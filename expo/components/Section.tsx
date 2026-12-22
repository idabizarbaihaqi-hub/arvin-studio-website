import type { ReactNode } from "react";
import { View } from "react-native";

import { Text } from "@/components/ui/Text";
import { hairline } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** A section heading in the display face with an optional line of description under it. */
export function SectionHeading({ title, description, className }: { title: string; description?: string; className?: string }) {
  return (
    <View className={cn("gap-stack px-margin", className)}>
      <Text accessibilityRole="header" className="font-display text-[22px] leading-[28px] text-foreground">
        {title}
      </Text>
      {description ? <Text className="text-[15px] leading-[21px] text-muted-foreground">{description}</Text> : null}
    </View>
  );
}

/** One row of a plain list: a leading mark, the text, and an optional trailing element. */
export function ListRow({ leading, title, detail, trailing, last }: { leading?: ReactNode; title: string; detail?: string; trailing?: ReactNode; last?: boolean }) {
  return (
    <View className="flex-row items-center gap-inset pl-margin">
      {leading ? <View className="w-[44px] items-center">{leading}</View> : null}
      <View style={{ borderBottomWidth: last ? 0 : hairline }} className="min-h-[60px] flex-1 flex-row items-center gap-item border-border py-item pr-margin">
        <View className="flex-1 gap-inline">
          <Text className="text-[17px] leading-[22px] text-foreground">{title}</Text>
          {detail ? <Text className="text-[15px] leading-[20px] text-muted-foreground">{detail}</Text> : null}
        </View>
        {trailing}
      </View>
    </View>
  );
}
