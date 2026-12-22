import { Image } from "expo-image";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/Icon";
import { ListRow, SectionHeading } from "@/components/Section";
import { Shelf } from "@/components/ui/Shelf";
import { Text } from "@/components/ui/Text";
import { brand, reasons, values } from "@/lib/content";
import { readable } from "@/lib/layout";
import { hairline, radius } from "@/lib/theme";

const testimonialSlots = ["Ulasan klien pertama", "Ulasan klien kedua", "Ulasan klien ketiga"];

export default function AboutScreen() {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView className="flex-1 bg-background" contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ ...readable, paddingBottom: insets.bottom + 32 }}>
      <View className="px-margin pt-inset">
        <Image
          source={require("../assets/about.jpg")}
          contentFit="cover"
          transition={200}
          style={{ width: "100%", aspectRatio: 4 / 3, borderRadius: radius.hero, borderWidth: StyleSheet.hairlineWidth, borderColor: "rgba(255,255,255,0.1)" }}
          accessibilityLabel="Meja kerja studio dengan kamera, laptop, dan alat musik"
        />
      </View>
      <View className="gap-item px-margin pt-group">
        <Text accessibilityRole="header" className="font-display text-[34px] leading-[41px] text-foreground">
          Technology Meets <Text className="font-display text-[34px] leading-[41px] text-primary">Creativity.</Text>
        </Text>
        <Text className="text-[17px] leading-[25px] text-muted-foreground">
          ARVIN STUDIO merupakan perusahaan layanan teknologi digital dan industri kreatif yang berfokus pada pengembangan solusi
          inovatif untuk kebutuhan bisnis, perusahaan, UMKM, dan individu.
        </Text>
        <Text className="text-[17px] leading-[25px] text-muted-foreground">
          Kami menggabungkan teknologi, kreativitas, serta pendekatan profesional untuk menghadirkan hasil yang berkualitas dan
          relevan dengan perkembangan era digital.
        </Text>
      </View>

      <View className="gap-group px-margin pt-pause">
        <View className="gap-stack">
          <Text className="font-display text-[22px] leading-[28px] text-primary">Visi</Text>
          <Text className="text-[17px] leading-[25px] text-foreground">
            Menjadi mitra teknologi digital dan kreatif yang tepercaya bagi bisnis dan individu di era digital.
          </Text>
        </View>
        <View className="gap-stack">
          <Text className="font-display text-[22px] leading-[28px] text-primary">Misi</Text>
          <Text className="text-[17px] leading-[25px] text-foreground">
            Menghadirkan solusi teknologi, karya kreatif, dan produksi musik yang berkualitas dengan pendekatan profesional dan
            komunikasi yang jelas.
          </Text>
        </View>
      </View>

      <SectionHeading className="pb-stack pt-pause" title="Nilai Profesional" />
      {values.map((v, i) => (
        <ListRow key={v.title} last={i === values.length - 1} leading={<Icon name={v.icon} />} title={v.title} detail={v.text} />
      ))}

      <SectionHeading className="pb-stack pt-pause" title="Why Choose ARVIN STUDIO?" />
      {reasons.map((r, i) => (
        <ListRow key={r.title} last={i === reasons.length - 1} leading={<Icon name={r.icon} />} title={r.title} />
      ))}

      <SectionHeading className="pb-inset pt-pause" title="What Our Clients Say." description="Ruang ini disiapkan untuk ulasan klien. Belum ada ulasan asli yang ditampilkan." />
      <Shelf
        data={testimonialSlots}
        keyExtractor={(t) => t}
        itemWidth={280}
        accessibilityLabel="Tempat ulasan klien"
        renderItem={(t) => (
          <View style={{ borderWidth: hairline }} className="min-h-[168px] justify-between rounded-card border-border bg-card p-inset">
            <Text className="font-display text-[48px] leading-[56px] text-primary/60">“</Text>
            <View className="gap-inline">
              <Text className="text-[17px] leading-[22px] text-foreground">{t}</Text>
              <Text className="text-[13px] leading-[18px] text-muted-foreground">Contoh tampilan, akan diisi ulasan asli</Text>
            </View>
          </View>
        )}
      />

      <View className="items-center gap-stack px-margin pt-pause">
        <Text className="font-display text-[22px] leading-[28px] tracking-[4px] text-foreground">{brand.name}</Text>
        <Text className="text-center text-[15px] leading-[21px] text-muted-foreground">{brand.tagline}</Text>
        <Text className="pt-stack text-center text-[13px] leading-[18px] text-muted-foreground">{brand.copyright}</Text>
      </View>
    </ScrollView>
  );
}
