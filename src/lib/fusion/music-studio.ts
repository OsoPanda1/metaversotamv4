import { z } from "zod";

export const projectSchema = z.object({
  title: z.string().trim().min(1, "Escribe un título").max(120),
  genre: z.string().trim().min(1).max(80),
  bpm: z.coerce.number().int().min(40).max(240),
  mood: z.string().trim().min(1).max(120),
  instruments: z.string().trim().min(1).max(240),
  lyrics: z.string().max(10000),
});
export type MusicBrief = z.infer<typeof projectSchema>;

export function buildMusicPrompt(brief: MusicBrief) {
  return `${brief.genre}, ${brief.bpm} BPM, ${brief.mood}, ${brief.instruments}. Tema: ${brief.title}. Estructura: intro, verso, pre-coro, coro, verso, puente, coro final y outro. Composición original; no imitar artistas ni voces sin autorización.`;
}

// Adapted with user-declared permission from FSFCR16/AirBeat,
// carpeta-nodejs/drivers/drivers.canciones.js: normalizeText.
export function normalizeMusicText(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
export function projectFilename(title: string) {
  return normalizeMusicText(title).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "proyecto-musical";
}

// Adapted from the theme/style -> editable lyric flow of inoveae-git/inoveMusic.
// Original educational placeholders, not its lyrics or a neural generation.
export function lyricTemplate(title: string) {
  return `[Intro]\nDescribe el ambiente de ${title}.\n\n[Verse 1]\nCuenta una escena concreta en cuatro líneas.\n\n[Pre-Chorus]\nIntroduce el cambio emocional.\n\n[Chorus]\n${title}\nEscribe aquí tu frase más memorable.\nRepite el hook con una variación.\n\n[Verse 2]\nHaz avanzar la historia, sin repetir el primer verso.\n\n[Bridge]\nCambia la perspectiva y reduce la instrumentación.\n\n[Final Chorus]\nRecupera el hook con mayor intensidad.\n\n[Outro]\nCierra la historia.`;
}

export function audioMetrics(channels: readonly Float32Array[], sampleRate: number) {
  if (!channels.length || sampleRate <= 0 || !channels[0]?.length) throw new Error("Audio vacío o inválido");
  let peak = 0, sum = 0, samples = 0, clipped = 0;
  for (const channel of channels) {
    for (const value of channel) {
      const absolute = Math.abs(value);
      peak = Math.max(peak, absolute);
      sum += value * value;
      samples++;
      if (absolute >= 1) clipped++;
    }
  }
  const rms = Math.sqrt(sum / samples);
  return {
    duration: channels[0].length / sampleRate,
    channels: channels.length,
    sampleRate,
    peakDb: peak > 0 ? 20 * Math.log10(peak) : null,
    rmsDb: rms > 0 ? 20 * Math.log10(rms) : null,
    clippedPercent: clipped / samples * 100,
  };
}