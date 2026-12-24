import { describe, expect, it } from "vitest";
import { audioMetrics, buildMusicPrompt, lyricTemplate, projectFilename, projectSchema } from "./music-studio";

describe("Unified music tools", () => {
  it("keeps the chosen tempo, style and instruments in the musical prompt", () => {
    const prompt = buildMusicPrompt({ title: "Memoria de agua", genre: "Pop", bpm: 92, mood: "Nostálgica", instruments: "Piano y bajo", lyrics: "" });
    expect(prompt).toContain("Pop, 92 BPM, Nostálgica, Piano y bajo");
    expect(prompt).toContain("Memoria de agua");
  });
  it("makes an editable sectioned lyric template, not a simulated song", () => {
    expect(lyricTemplate("Mi viaje")).toContain("[Chorus]\nMi viaje");
    expect(lyricTemplate("Mi viaje")).toContain("[Bridge]");
  });
  it("normalizes accents for safe project export filenames", () => {
    expect(projectFilename("Canción: corazón / 01")).toBe("cancion-corazon-01");
    expect(projectFilename("🎶")).toBe("proyecto-musical");
  });
  it("measures PCM peak, RMS, clipping and duration from actual samples", () => {
    const result = audioMetrics([new Float32Array([0, 0.5, -0.5, 1])], 4);
    expect(result.duration).toBe(1);
    expect(result.peakDb).toBe(0);
    expect(result.rmsDb).toBeCloseTo(20 * Math.log10(Math.sqrt(0.375)));
    expect(result.clippedPercent).toBe(25);
  });
  it("reports digital silence without infinite display values", () => {
    expect(audioMetrics([new Float32Array(4)], 4).rmsDb).toBeNull();
  });
  it("rejects an empty title and invalid musical tempo", () => {
    expect(projectSchema.safeParse({ title: "", bpm: 0 }).success).toBe(false);
  });
});