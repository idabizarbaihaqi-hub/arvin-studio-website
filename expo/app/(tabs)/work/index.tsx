import { Image } from "expo-image";
import { useState } from "react";
import { FlatList, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from "react-native";

import { useTabBarClearance } from "@/components/floating-tab-bar";
import { Text } from "@/components/ui/Text";
import { ZoomLink } from "@/components/ui/ZoomLink";
import { workCategories, works, type WorkCategory } from "@/lib/content";
import { tick } from "@/lib/haptics";
import { READABLE_WIDTH } from "@/lib/layout";
import { radius, space } from "@/lib/theme";
import { cn } from "@/lib/utils";

const filters: ("Semua" | WorkCategory)[] = ["Semua", ...workCategories];

export default function WorkScreen() {
  const clearance = useTabBarClearance();
  const { width } = useWindowDimensions();
  const [filter, setFilter] = useState<"Semua" | WorkCategory>("Semua");
  const data = filter === "Semua" ? works : works.filter((w) => w.category === filter);
  const column = (Math.min(width, READABLE_WIDTH) - space.margin * 2 - space.item) / 2;

  return (
    <FlatList
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      data={data}
      keyExtractor={(w) => w.id}
      numColumns={2}
      columnWrapperStyle={{ gap: space.item, paddingHorizontal: space.margin }}
      contentContainerStyle={{ paddingBottom: clearance + 32, gap: space.margin, width: "100%", maxWidth: READABLE_WIDTH, alignSelf: "center" }}
      ListHeaderComponent={
        <View className="gap-inset pt-stack">
          <Text className="px-margin text-[15px] leading-[21px] text-muted-foreground">
            Our Work, Our Creativity. Semua karya di sini adalah contoh ilustratif, bukan proyek klien.
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: space.margin, gap: space.stack }}>
            {filters.map((f) => {
              const selected = f === filter;
              return (
                <Pressable
                  key={f}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  onPress={() => {
                    tick();
                    setFilter(f);
                  }}
                  className={cn("min-h-[44px] justify-center rounded-full px-4", selected ? "bg-primary" : "bg-secondary active:bg-muted")}
                >
                  <Text className={cn("text-[15px]", selected ? "font-semibold text-primary-foreground" : "text-foreground")}>{f}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      }
      renderItem={({ item }) => (
        <ZoomLink
          href={{ pathname: "/work/[id]", params: { id: item.id } }}
          accessibilityLabel={`${item.title}, ${item.category}`}
          style={{ width: column }}
        >
          <Image
            source={item.image}
            contentFit="cover"
            transition={200}
            style={{ width: column, height: column * 1.25, borderRadius: radius.card, borderWidth: StyleSheet.hairlineWidth, borderColor: "rgba(255,255,255,0.1)" }}
          />
          <Text className="pt-stack text-[15px] font-semibold leading-[20px] text-foreground">{item.title}</Text>
          <Text className="text-[13px] leading-[18px] text-muted-foreground">{item.category}</Text>
        </ZoomLink>
      )}
    />
  );
}
