import { Link } from "expo-router";
import { Pressable, ScrollView, View } from "react-native";

import { useTabBarClearance } from "@/components/floating-tab-bar";
import { Icon } from "@/components/Icon";
import { ListRow } from "@/components/Section";
import { Text } from "@/components/ui/Text";
import { services } from "@/lib/content";
import { readable } from "@/lib/layout";

export default function ServicesScreen() {
  const clearance = useTabBarClearance();
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ ...readable, paddingBottom: clearance + 32 }}
    >
      <Text className="px-margin pb-inset pt-stack text-[15px] leading-[21px] text-muted-foreground">
        Tujuh lini layanan teknologi dan kreativitas untuk bisnis, perusahaan, UMKM, maupun personal.
      </Text>
      {services.map((s, i) => (
        <Link key={s.id} href={{ pathname: "/service/[id]", params: { id: s.id } }} asChild>
          <Pressable accessibilityRole="link" accessibilityLabel={`${s.no}. ${s.title}`} className="active:bg-secondary">
            <ListRow
              last={i === services.length - 1}
              leading={<Text className="font-display text-[22px] leading-[28px] text-primary">{s.no}</Text>}
              title={s.title}
              detail={s.summary}
              trailing={<Icon name="chevron.right" size={18} tone="muted" />}
            />
          </Pressable>
        </Link>
      ))}
      <View className="pt-group">
        <Link href="/pricing" asChild>
          <Pressable accessibilityRole="link" className="active:bg-secondary">
            <ListRow
              last
              leading={<Icon name="tag" />}
              title="Harga & penawaran"
              detail="Setiap proyek dihitung sesuai kebutuhan."
              trailing={<Icon name="chevron.right" size={18} tone="muted" />}
            />
          </Pressable>
        </Link>
      </View>
    </ScrollView>
  );
}
