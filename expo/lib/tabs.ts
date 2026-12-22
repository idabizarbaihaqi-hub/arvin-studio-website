import type { AndroidSymbol, SFSymbol } from "expo-symbols";

export type AppTab = {
  name: string;
  title: string;
  sf: { default: SFSymbol; selected: SFSymbol };
  md: AndroidSymbol;
  web: AndroidSymbol;
};

export const accent = "#c6a66b";
export const accentTint = "#3a3324";

export const tabs: AppTab[] = [
  { name: "index", title: "Studio", sf: { default: "sparkles", selected: "sparkles" }, md: "auto_awesome", web: "auto_awesome" },
  { name: "services", title: "Layanan", sf: { default: "square.grid.2x2", selected: "square.grid.2x2.fill" }, md: "grid_view", web: "grid_view" },
  { name: "work", title: "Karya", sf: { default: "photo.on.rectangle", selected: "photo.fill.on.rectangle.fill" }, md: "photo_library", web: "photo_library" },
  { name: "contact", title: "Kontak", sf: { default: "envelope", selected: "envelope.fill" }, md: "mail", web: "mail" },
];
