import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from "react-native";

import { useTabBarClearance } from "@/components/floating-tab-bar";
import { Icon } from "@/components/Icon";
import { ListRow } from "@/components/Section";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { contactOptions, services } from "@/lib/content";
import { success, tick } from "@/lib/haptics";
import { readable } from "@/lib/layout";
import { hairline } from "@/lib/theme";
import { cn } from "@/lib/utils";

export default function ContactScreen() {
  const clearance = useTabBarClearance();
  const params = useLocalSearchParams<{ service?: string }>();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState<string | undefined>(params.service);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (params.service) {
      setService(params.service);
      setDone(false);
    }
  }, [params.service]);

  const chosen = services.find((s) => s.id === service);

  function submit() {
    if (!name.trim() || !contact.trim()) {
      setError("Isi nama dan email atau nomor WhatsApp Anda.");
      return;
    }
    setError("");
    success();
    setDone(true);
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <ScrollView
        className="flex-1 bg-background"
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ ...readable, paddingBottom: clearance + 32 }}
      >
        <View className="gap-stack px-margin pb-group pt-stack">
          <Text accessibilityRole="header" className="font-display text-[28px] leading-[34px] text-foreground">
            Let&apos;s Build Something <Text className="font-display text-[28px] leading-[34px] text-primary">Extraordinary.</Text>
          </Text>
          <Text className="text-[15px] leading-[21px] text-muted-foreground">
            Punya ide atau proyek yang ingin diwujudkan? Mari diskusikan kebutuhan Anda bersama ARVIN STUDIO.
          </Text>
        </View>

        {done ? (
          <View style={{ borderWidth: hairline }} className="mx-margin gap-item rounded-card border-primary/40 bg-card p-inset">
            <Icon name="checkmark.circle" size={28} />
            <Text className="font-display text-[22px] leading-[28px] text-foreground">Terima kasih, {name.trim()}.</Text>
            <Text className="text-[15px] leading-[21px] text-muted-foreground">
              Formulir ini masih tampilan contoh, jadi pesan Anda belum terkirim ke ARVIN STUDIO.
              {chosen ? ` Layanan yang Anda pilih: ${chosen.title}.` : ""}
            </Text>
            <Button variant="tinted" onPress={() => setDone(false)}>
              Ubah pesan
            </Button>
          </View>
        ) : (
          <View className="gap-item px-margin">
            <Input
              accessibilityLabel="Nama"
              placeholder="Nama"
              value={name}
              onChangeText={setName}
              autoComplete="name"
              textContentType="name"
              returnKeyType="next"
              className="min-h-[52px] text-[17px]"
            />
            <Input
              accessibilityLabel="Email atau WhatsApp"
              placeholder="Email atau WhatsApp"
              value={contact}
              onChangeText={setContact}
              autoCapitalize="none"
              keyboardType="email-address"
              className="min-h-[52px] text-[17px]"
            />
            <Text className="pt-stack text-[15px] text-muted-foreground">Layanan yang diminati</Text>
            <View className="flex-row flex-wrap gap-stack">
              {services.map((s) => {
                const selected = s.id === service;
                return (
                  <Pressable
                    key={s.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => {
                      tick();
                      setService(selected ? undefined : s.id);
                    }}
                    className={cn("min-h-[44px] justify-center rounded-full px-4", selected ? "bg-primary" : "bg-secondary active:bg-muted")}
                  >
                    <Text className={cn("text-[15px]", selected ? "font-semibold text-primary-foreground" : "text-foreground")}>{s.short}</Text>
                  </Pressable>
                );
              })}
            </View>
            <Input
              accessibilityLabel="Ceritakan proyek Anda"
              placeholder="Ceritakan proyek Anda"
              value={message}
              onChangeText={setMessage}
              multiline
              textAlignVertical="top"
              className="mt-stack min-h-[120px] text-[17px]"
            />
            {error ? <Text className="text-[15px] text-destructive">{error}</Text> : null}
            <Button className="mt-stack min-h-[52px]" onPress={submit}>
              Kirim Permintaan
            </Button>
          </View>
        )}

        <Text className="px-margin pb-stack pt-pause font-display text-[22px] leading-[28px] text-foreground">Hubungi langsung</Text>
        <Text className="px-margin pb-stack text-[15px] leading-[21px] text-muted-foreground">Detail kontak di bawah ini masih contoh.</Text>
        {contactOptions.map((c, i) => (
          <ListRow key={c.title} last={i === contactOptions.length - 1} leading={<Icon name={c.icon} />} title={c.title} detail={c.value} />
        ))}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
