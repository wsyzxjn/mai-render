export type AudioSegment = {
  bank: string;
  cue: number;
  start: number;
  end: number;
  offset: number;
  gain: number;
  loop: boolean;
};
export const SAMPLE_RATE = 48000;
export const decoder = new OfflineAudioContext(2, 1, SAMPLE_RATE);
export const cues = new Map<string, Promise<AudioBuffer>>();

export function cue(key: string) {
  if (!cues.has(key)) {
    cues.set(
      key,
      fetch(`content/audio/${key.toLowerCase()}.flac`)
        .then((response) => {
          if (!response.ok) throw new Error(`${key}: HTTP ${response.status}`);
          return response.arrayBuffer();
        })
        .then((bytes) => decoder.decodeAudioData(bytes)),
    );
  }
  return cues.get(key)!;
}

// Replays the recorded voices offline: each segment is one cue on one player between two virtual times.
// Summed by hand: an OfflineAudioContext graph costs every node every quantum, ~18 s for a 2000-segment chart.
export async function mix(segments: AudioSegment[], duration: number, shifts: Map<string, number>) {
  const length = Math.max(1, Math.ceil(duration * SAMPLE_RATE));
  const buffer = new AudioBuffer({ length, numberOfChannels: 2, sampleRate: SAMPLE_RATE });
  const output = [buffer.getChannelData(0), buffer.getChannelData(1)];
  const keys = [...new Set(segments.map((segment) => `${segment.bank}/${segment.cue}`))];
  const missing: string[] = [];
  const buffers = new Map<string, AudioBuffer | null>();
  // One request at a time: simple static servers refuse bursts of connections.
  for (const key of keys) {
    try {
      buffers.set(key, await cue(key));
    } catch (error) {
      missing.push(key);
      console.warn(error);
      buffers.set(key, null);
    }
  }
  for (const segment of segments) {
    const key = `${segment.bank}/${segment.cue}`;
    const buffer = buffers.get(key);
    if (!buffer || segment.gain <= 0) continue;
    let when = segment.start,
      offset = segment.offset + (shifts.get(key) ?? 0);
    if (offset < 0) {
      when -= offset;
      offset = 0;
    }
    if (when < 0) {
      offset -= when;
      when = 0;
    }
    const end = Math.min(segment.end, duration);
    if (end <= when || (!segment.loop && offset >= buffer.duration)) continue;
    const from = Math.round(when * SAMPLE_RATE),
      to = Math.min(length, Math.round(end * SAMPLE_RATE));
    let skip = Math.round(offset * SAMPLE_RATE);
    if (segment.loop) skip %= buffer.length;
    output.forEach((target, channel) => {
      const source = buffer.getChannelData(Math.min(channel, buffer.numberOfChannels - 1));
      for (let i = from, read = skip; i < to; i++, read++) {
        if (read >= source.length) {
          if (!segment.loop) break;
          read = 0;
        }
        target[i] += source[read] * segment.gain;
      }
    });
  }
  // Cue gains keep headroom for overlaps. Clip a rare overload at full scale instead of quieting the whole song.
  for (const data of output)
    for (let i = 0; i < data.length; i++) data[i] = Math.max(-1, Math.min(1, data[i]));
  return { buffer, missing };
}
