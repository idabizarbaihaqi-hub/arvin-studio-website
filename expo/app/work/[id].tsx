import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/Icon";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { ZoomTarget } from "@/components/ui/ZoomLink";
import { works } from "@/lib/content";
import { READABLE_WIDTH } from "@/lib/layout";

export default function WorkDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const work = works.find((w) => w.id === id) ?? works[0];
  const w = Math.min(width, READABLE_WIDTH);

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="never"
      contentContainerStyle={{ paddingBottom: insets.bottom + 32, alignItems: "center" }}
    >
      <ZoomTarget style={{ width: w, height: w * 1.25 }}>
        <Image source={work.image} contentFit="cover" style={{ width: w, height: w * 1.25 }} accessibilityLabel={work.title} />
      </ZoomTarget>
      <View style={{ width: w }} className="gap-stack px-margin pt-margin">
        <Text className="text-[13px] leading-[18px] tracking-[1.2px] text-primary">{work.category.toUpperCase()}</Text>
        <Text accessibilityRole="header" className="font-display text-[28px] leading-[34px] text-foreground">
          {work.title}
        </Text>
        <Text className="text-[17px] leading-[24px] text-muted-foreground">{work.description}</Text>
        <View className="gap-item pt-inset">
          {work.scope.map((s) => (
            <View key={s} className="flex-row items-center gap-item">
              <Icon name="checkmark" size={18} />
              <Text className="flex-1 text-[17px] leading-[22px] text-foreground">{s}</Text>
            </View>
          ))}
        </View>
        <Text className="pt-inset text-[13px] leading-[18px] text-muted-foreground">Contoh ilustratif, bukan proyek klien.</Text>
        <Button className="mt-inset min-h-[52px]" onPress={() => router.navigate("/contact")}>
          Diskusikan Proyek Serupa
        </Button>
      </View>
    </ScrollView>
  );
}
