import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/Icon";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { services } from "@/lib/content";
import { readable } from "@/lib/layout";
import { hairline } from "@/lib/theme";

export default function ServiceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const service = services.find((s) => s.id === id) ?? services[0];

  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1" contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ ...readable, paddingBottom: 32 }}>
        <View className="gap-stack px-margin pt-inset">
          <View className="flex-row items-end justify-between">
            <Text className="font-display text-[68px] leading-[80px] text-primary">{service.no}</Text>
            <View className="pb-inset">
              <Icon name={service.icon} size={34} />
            </View>
          </View>
          <Text accessibilityRole="header" className="font-display text-[28px] leading-[34px] text-foreground">
            {service.title}
          </Text>
          <Text className="text-[17px] leading-[24px] text-muted-foreground">{service.summary}</Text>
        </View>
        <View className="pt-group">
          {service.items.map((item, i) => (
            <View key={item} className="flex-row items-center gap-inset pl-margin">
              <Icon name="checkmark" size={18} />
              <View
                style={{ borderBottomWidth: i < service.items.length - 1 ? hairline : 0 }}
                className="min-h-[52px] flex-1 justify-center border-border py-item pr-margin"
              >
                <Text className="text-[17px] leading-[22px] text-foreground">{item}</Text>
              </View>
            </View>
          ))}
        </View>
        <Text className="px-margin pt-group text-[15px] leading-[21px] text-muted-foreground">
          Harga disusun sebagai penawaran khusus sesuai kebutuhan proyek Anda.
        </Text>
      </ScrollView>
      <View className="bg-background px-margin pt-item" style={{ paddingBottom: insets.bottom + 12 }}>
        <Button className="min-h-[52px]" onPress={() => router.navigate({ pathname: "/contact", params: { service: service.id } })}>
          Request a Quote
        </Button>
      </View>
    </View>
  );
}
