import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Link, useRouter } from "expo-router";
import { Platform, Pressable, ScrollView, StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTabBarClearance } from "@/components/floating-tab-bar";
import { Icon } from "@/components/Icon";
import { ListRow, SectionHeading } from "@/components/Section";
import { Button } from "@/components/ui/Button";
import { Shelf } from "@/components/ui/Shelf";
import { Text } from "@/components/ui/Text";
import { ZoomLink } from "@/components/ui/ZoomLink";
import { brand, processSteps, services, works } from "@/lib/content";
import { useEntrance } from "@/lib/motion";
import { hairline, radius, useThemeColors } from "@/lib/theme";

const featured = [works[4], works[0], works[7], works[3]];

export default function StudioScreen() {
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  const colors = useThemeColors();
  const router = useRouter();
  const enter = useEntrance("studio");
  const bottom = Platform.OS === "ios" ? insets.bottom + 72 : clearance;

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentInsetAdjustmentBehavior="never"
      contentContainerStyle={{ paddingBottom: bottom + 32 }}
    >
      <View style={{ minHeight: 640, paddingTop: insets.top + 12 }} className="justify-between">
        <Image
          source={require("../../assets/hero.jpg")}
          contentFit="cover"
          contentPosition="top"
          transition={200}
          style={StyleSheet.absoluteFill}
          accessibilityLabel="Studio ARVIN dengan aliran garis emas"
        />
        <LinearGradient
          colors={["rgba(8,9,11,0.55)", "rgba(8,9,11,0)", "rgba(8,9,11,0.88)", colors.background]}
          locations={[0, 0.22, 0.6, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View className="px-margin">
          <Text className="font-display text-[17px] leading-[22px] tracking-[3px] text-foreground">{brand.name}</Text>
          <Text className="text-[10px] leading-[14px] tracking-[1.6px] text-primary">{brand.subtitle}</Text>
        </View>
        <Animated.View entering={enter(0)}>
          <View className="gap-inset px-margin pt-hero">
          <Text accessibilityRole="header" className="font-display text-[34px] leading-[41px] text-foreground">
            Building <Text className="font-display text-[34px] leading-[41px] text-primary">Digital Experiences</Text> That Move
            Businesses <Text className="font-display text-[34px] leading-[41px] text-primary">Forward.</Text>
          </Text>
          <Text className="text-[15px] leading-[22px] text-muted-foreground">
            ARVIN STUDIO menghadirkan solusi teknologi digital, pengembangan aplikasi, website profesional, produksi kreatif,
            fotografi, videografi, hingga musik original untuk membantu bisnis dan individu berkembang.
          </Text>
          <View className="gap-item pt-stack">
            <Button className="min-h-[52px]" onPress={() => router.navigate("/contact")}>
              Konsultasi Sekarang
            </Button>
            <Button variant="tinted" className="min-h-[52px]" onPress={() => router.navigate("/work")}>
              Lihat Portofolio
            </Button>
          </View>
          </View>
        </Animated.View>
      </View>

      <SectionHeading
        className="pb-inset pt-pause"
        title="Solusi Digital Lengkap & Profesional"
        description="Kami menghadirkan berbagai layanan teknologi dan kreativitas untuk memenuhi kebutuhan bisnis, perusahaan, UMKM, maupun personal."
      />
      <Shelf
        data={services}
        keyExtractor={(s) => s.id}
        itemWidth={248}
        accessibilityLabel="Layanan"
        renderItem={(s) => (
          <Link href={{ pathname: "/service/[id]", params: { id: s.id } }} asChild>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={`${s.no}. ${s.title}`}
              style={{ borderWidth: hairline }}
              className="min-h-[236px] justify-between rounded-card border-primary/25 bg-card p-inset active:bg-secondary"
            >
              <View className="flex-row items-start justify-between">
                <Text className="font-display text-[34px] leading-[40px] text-primary">{s.no}</Text>
                <Icon name={s.icon} size={24} />
              </View>
              <View className="gap-stack">
                <Text className="text-[17px] font-semibold leading-[22px] text-foreground">{s.title}</Text>
                <Text className="text-[15px] leading-[20px] text-muted-foreground">{s.summary}</Text>
                <View className="flex-row items-center gap-inline pt-inline">
                  <Text className="text-[15px] font-semibold text-primary">Explore Service</Text>
                  <Icon name="arrow.right" size={16} />
                </View>
              </View>
            </Pressable>
          </Link>
        )}
      />

      <SectionHeading className="pb-inset pt-pause" title="Our Work, Our Creativity." description="Contoh ilustratif dari jenis karya yang kami kerjakan." />
      <Shelf
        data={featured}
        keyExtractor={(w) => w.id}
        itemWidth={200}
        accessibilityLabel="Karya pilihan"
        renderItem={(w) => (
          <ZoomLink href={{ pathname: "/work/[id]", params: { id: w.id } }} accessibilityLabel={`${w.title}, ${w.category}`}>
            <Image
              source={w.image}
              contentFit="cover"
              transition={200}
              style={{ width: 200, height: 250, borderRadius: radius.card, borderWidth: StyleSheet.hairlineWidth, borderColor: "rgba(255,255,255,0.1)" }}
            />
            <Text className="pt-stack text-[15px] font-semibold leading-[20px] text-foreground">{w.title}</Text>
            <Text className="text-[13px] leading-[18px] text-muted-foreground">{w.category}</Text>
          </ZoomLink>
        )}
      />

      <SectionHeading className="pb-inset pt-pause" title="From Ideas to Excellence." />
      <View className="px-margin">
        {processSteps.map((step, i) => (
          <View key={step.title} className="flex-row gap-inset">
            <View className="w-[44px] items-center">
              <View style={{ borderWidth: hairline }} className="h-[44px] w-[44px] items-center justify-center rounded-full border-primary/60">
                <Text className="font-display text-[17px] leading-[22px] text-primary">{i + 1}</Text>
              </View>
              {i < processSteps.length - 1 ? <View style={{ width: hairline }} className="flex-1 bg-primary/40" /> : null}
            </View>
            <View className="flex-1 gap-inline pb-group pt-stack">
              <Text className="text-[17px] font-semibold leading-[22px] text-foreground">{step.title}</Text>
              <Text className="text-[15px] leading-[20px] text-muted-foreground">{step.text}</Text>
            </View>
          </View>
        ))}
      </View>

      <View className="pt-inset">
        <Link href="/about" asChild>
          <Pressable accessibilityRole="link" className="active:bg-secondary">
            <ListRow title="Tentang ARVIN STUDIO" detail="Technology Meets Creativity." trailing={<Icon name="chevron.right" size={18} tone="muted" />} />
          </Pressable>
        </Link>
        <Link href="/pricing" asChild>
          <Pressable accessibilityRole="link" className="active:bg-secondary">
            <ListRow last title="Harga & penawaran" detail="Flexible Solutions for Every Need." trailing={<Icon name="chevron.right" size={18} tone="muted" />} />
          </Pressable>
        </Link>
      </View>
    </ScrollView>
  );
}
