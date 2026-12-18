import { useEffect, useRef, useState } from 'react';

// A quiet, locally synthesized loop. No audio or network activity before the first click.
function playValley(ctx: AudioContext) {
  const volume = ctx.createGain();
  volume.gain.value = 0.24;
  volume.connect(ctx.destination);

  const chime = (pitch: number, at: number, duration: number, gain: number) => {
    const tone = ctx.createOscillator();
    const envelope = ctx.createGain();
    tone.frequency.value = pitch;
    envelope.gain.setValueAtTime(0, at);
    envelope.gain.linearRampToValueAtTime(gain, at + 0.07);
    envelope.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    tone.connect(envelope).connect(volume);
    tone.start(at);
    tone.stop(at + duration);
  };

  const chords = [
    [196, 293.66, 493.88],
    [164.81, 246.94, 392],
    [130.81, 196, 329.63],
    [146.83, 220, 369.99],
  ];
  let step = 0;
  const phrase = () => {
    const t = ctx.currentTime + 0.04;
    const notes = chords[step++ % chords.length];
    notes.forEach((note, i) => chime(note, t + i * 0.39, 5, 0.24 - i * 0.05));
    chime(notes[1] * 2, t + 2.34, 3.8, 0.08);
    chime(notes[0] * 2, t + 3.12, 3.4, 0.1);
  };
  phrase();
  const timer = window.setInterval(phrase, 4680);
  return () => {
    window.clearInterval(timer);
    volume.gain.setTargetAtTime(0, ctx.currentTime, 0.04);
    window.setTimeout(() => void ctx.close(), 200);
  };
}

export default function Soundscape() {
  const [playing, setPlaying] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const stop = useRef<(() => void) | null>(null);
  const [available, setAvailable] = useState(true);

  const silence = () => {
    stop.current?.();
    stop.current = null;
    setPlaying(false);
  };

  useEffect(() => {
    if (!window.AudioContext) setAvailable(false);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) silence();
    });
    if (button.current) observer.observe(button.current);
    const onHide = () => {
      if (document.hidden) silence();
    };
    document.addEventListener('visibilitychange', onHide);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onHide);
      stop.current?.();
    };
  }, []);

  if (!available) return null;

  return (
    <button
      ref={button}
      type="button"
      aria-pressed={playing}
      className="sound"
      onClick={() => {
        if (playing) return silence();
        try {
          const audio = new AudioContext();
          void audio.resume().catch(silence);
          stop.current = playValley(audio);
          setPlaying(true);
        } catch {
          setAvailable(false);
        }
      }}
    >
      <span className="sound-wave" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      Sound {playing ? 'on' : 'off'}
    </button>
  );
}
