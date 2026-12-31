export type SensitivityProfileId = "fast" | "balanced" | "one-tap" | "sniper" | "clip-hitter";

export type SensitivityValues = {
  general: number;
  redDot: number;
  scope2x: number;
  scope4x: number;
  sniperScope: number;
  freeLook: number;
};

export const sensitivityProfiles: { id: SensitivityProfileId; name: string; nameEn: string; description: string; descriptionEn: string }[] = [
  { id: "fast", name: "سريع", nameEn: "FAST", description: "حركة سريعة واستجابة عالية", descriptionEn: "Fast movement and responsive aiming" },
  { id: "balanced", name: "متوازن", nameEn: "BALANCED", description: "حل وسط بين السرعة والتحكم", descriptionEn: "A balance of speed and control" },
  { id: "one-tap", name: "ون تاب", nameEn: "ONE TAP", description: "سحب سريع وهيدشوت", descriptionEn: "Fast drag and headshot-focused" },
  { id: "sniper", name: "سنايبر", nameEn: "SNIPER", description: "تحكم أدق بالمناظير البعيدة", descriptionEn: "More controlled long-range scopes" },
  { id: "clip-hitter", name: "كليب هيتر", nameEn: "CLIP HITTER", description: "قتال هجومي ولقطات سريعة", descriptionEn: "Aggressive close-range highlight play" }
];

const clamp = (n: number, min = 0, max = 200) => Math.max(min, Math.min(max, Math.round(n)));

export function buildSensitivityProfile(device: {
  category?: string;
  processor?: string | null;
  refreshHz?: number | null;
  displayInches?: number | null;
}, profile: SensitivityProfileId): SensitivityValues {
  // Deterministic starting estimates only. They are not measured device benchmarks.
  const refresh = device.refreshHz ?? 60;
  const refreshBoost = refresh >= 120 ? 4 : refresh >= 90 ? 2 : 0;
  const chip = (device.processor ?? "").toLowerCase();
  const chipBoost = /a1[678]|a18|snapdragon 8|dimensity 9|tensor g[34]/.test(chip) ? 2 : 0;
  const sizeAdjust = device.displayInches && device.displayInches < 5.5 ? -2 : 0;
  const boost = refreshBoost + chipBoost + sizeAdjust;

  const bases: Record<SensitivityProfileId, SensitivityValues> = {
    fast: { general: 194, redDot: 188, scope2x: 178, scope4x: 160, sniperScope: 112, freeLook: 145 },
    balanced: { general: 180, redDot: 172, scope2x: 158, scope4x: 140, sniperScope: 95, freeLook: 115 },
    "one-tap": { general: 190, redDot: 185, scope2x: 174, scope4x: 155, sniperScope: 105, freeLook: 130 },
    sniper: { general: 174, redDot: 165, scope2x: 150, scope4x: 132, sniperScope: 82, freeLook: 100 },
    "clip-hitter": { general: 192, redDot: 188, scope2x: 176, scope4x: 154, sniperScope: 100, freeLook: 140 }
  };
  const b = bases[profile];
  const scopeFactor = profile === "sniper" ? 0.35 : 0.65;
  const result = {
    general: clamp(b.general + boost),
    redDot: clamp(b.redDot + boost),
    scope2x: clamp(b.scope2x + boost * scopeFactor),
    scope4x: clamp(b.scope4x + boost * scopeFactor),
    sniperScope: clamp(b.sniperScope + boost * 0.25),
    freeLook: clamp(b.freeLook + boost)
  };
  if (profile === "one-tap") result.general = Math.max(185, result.general);
  return result;
}
