export const tracks = [
  {
    title: 'Chromatic Drift',
    artist: 'Lune Atlas',
    album: 'CHROMATIC',
    cover: '/lab/chromatic.webp',
    duration: 222,
    root: 50,
    tempo: 84,
  },
  {
    title: 'Soft Focus',
    artist: 'Lune Atlas',
    album: 'AFTERGLOW',
    cover: '/lab/afterglow.webp',
    duration: 198,
    root: 55,
    tempo: 72,
  },
  {
    title: 'Violet Hours',
    artist: 'Lune Atlas',
    album: 'NIGHT STUDIES',
    cover: '/lab/afterglow.webp',
    duration: 246,
    root: 48,
    tempo: 66,
  },
] as const;

// Schedule only the next few notes. The transport is created by an explicit play
// gesture and disposed on pause, visibility change, gallery navigation or unmount.
export async function startSound(index: number, offset: number) {
  const context = new AudioContext();
  try {
    await context.resume();
  } catch (error) {
    await context.close();
    throw error;
  }
  const song = tracks[index];
  const bus = context.createGain();
  bus.gain.value = 0.24;
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 1800;
  bus.connect(filter);
  filter.connect(context.destination);
  const beat = 60 / song.tempo / 2;
  const origin = context.currentTime - offset;
  let next = Math.ceil(offset / beat);
  const chords = [
    [0, 4, 7, 11],
    [-5, 0, 4, 7],
    [-3, 0, 4, 9],
    [-7, -3, 0, 4],
  ];
  const note = (midi: number, at: number, length: number, level: number, type: OscillatorType) => {
    const osc = context.createOscillator();
    const amp = context.createGain();
    osc.type = type;
    osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    amp.gain.setValueAtTime(0.0001, at);
    amp.gain.exponentialRampToValueAtTime(level, at + 0.035);
    amp.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(amp);
    amp.connect(bus);
    osc.start(at);
    osc.stop(at + length + 0.02);
    osc.onended = () => {
      osc.disconnect();
      amp.disconnect();
    };
  };
  const schedule = () => {
    while (origin + next * beat < context.currentTime + 0.28) {
      const at = Math.max(context.currentTime, origin + next * beat);
      const chord = chords[Math.floor(next / 16) % 4];
      note(
        song.root + 12 + chord[[0, 2, 1, 3, 2, 1, 3, 0][next % 8]],
        at,
        beat * 2.9,
        0.22,
        'sine'
      );
      if (next % 8 === 0)
        chord.slice(0, 3).forEach((x) => note(song.root + x, at, beat * 7.8, 0.08, 'triangle'));
      next++;
    }
  };
  schedule();
  const timer = window.setInterval(schedule, 160);
  return {
    time: () => context.currentTime - origin,
    stop: () => {
      window.clearInterval(timer);
      void context.close().catch(() => {});
    },
  };
}
