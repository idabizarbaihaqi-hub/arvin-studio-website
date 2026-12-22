import { useRouter } from "expo-router";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ListRow, SectionHeading } from "@/components/Section";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { pricingOptions, services } from "@/lib/content";
import { readable } from "@/lib/layout";
import { hairline } from "@/lib/theme";

export default function PricingScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  return (
    <ScrollView className="flex-1 bg-background" contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ ...readable, paddingBottom: insets.bottom + 32 }}>
      <View className="gap-stack px-margin pt-inset">
        <Text accessibilityRole="header" className="font-display text-[34px] leading-[41px] text-foreground">
          Flexible Solutions for <Text className="font-display text-[34px] leading-[41px] text-primary">Every Need.</Text>
        </Text>
        <Text className="text-[17px] leading-[25px] text-muted-foreground">
          Kami tidak memasang harga tetap. Setiap proyek dihitung setelah kebutuhan Anda jelas.
        </Text>
      </View>
      <View className="gap-item px-margin pt-group">
        {pricingOptions.map((p, i) => (
          <View key={p.title} style={{ borderWidth: hairline }} className="flex-row gap-inset rounded-card border-primary/25 bg-card p-inset">
            <Text className="w-[32px] font-display text-[22px] leading-[28px] text-primary">{`0${i + 1}`}</Text>
            <View className="flex-1 gap-inline">
              <Text className="text-[17px] font-semibold leading-[22px] text-foreground">{p.title}</Text>
              <Text className="text-[15px] leading-[21px] text-muted-foreground">{p.text}</Text>
            </View>
          </View>
        ))}
      </View>
      <SectionHeading className="pb-stack pt-pause" title="Minta penawaran per layanan" />
      {services.map((s, i) => (
        <ListRow
          key={s.id}
          last={i === services.length - 1}
          leading={<Text className="font-display text-[17px] leading-[22px] text-primary">{s.no}</Text>}
          title={s.short}
          trailing={
            <Button
              variant="tinted"
              accessibilityLabel={`Request a Quote: ${s.title}`}
              onPress={() => router.navigate({ pathname: "/contact", params: { service: s.id } })}
            >
              Request a Quote
            </Button>
          }
        />
      ))}
    </ScrollView>
  );
}
