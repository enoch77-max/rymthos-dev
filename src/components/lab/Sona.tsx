import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronRight,
  Headphones,
  Heart,
  ListMusic,
  MoreHorizontal,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import { AppMark, PhoneSheet } from './Device';
import { startSound, tracks } from './sound';

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const waveform = Array.from(
  { length: 66 },
  (_, i) =>
    3 + Math.abs(Math.sin(i * 1.37) * Math.cos(i * 0.18)) * 18 + Math.sin(i * 0.27) ** 2 * 10
);

export default function Sona({ visible }: { visible: boolean }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(72);
  const [liked, setLiked] = useState<number[]>([]);
  const [repeat, setRepeat] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [queue, setQueue] = useState(false);
  const [error, setError] = useState('');
  const [likedOnly, setLikedOnly] = useState(false);
  const engine = useRef<Awaited<ReturnType<typeof startSound>> | null>(null);
  const generation = useRef(0);
  const resumeAfterSeek = useRef(false);
  const song = tracks[index];
  const pause = useCallback(() => {
    generation.current++;
    if (engine.current) {
      setElapsed(Math.floor(engine.current.time()));
      engine.current.stop();
      engine.current = null;
    }
    setPlaying(false);
  }, []);
  const play = useCallback(async (track: number, seconds: number) => {
    const token = ++generation.current;
    engine.current?.stop();
    engine.current = null;
    setError('');
    setIndex(track);
    setElapsed(seconds);
    try {
      const next = await startSound(track, seconds);
      if (token !== generation.current) {
        next.stop();
        return;
      }
      engine.current = next;
      setPlaying(true);
    } catch {
      if (token === generation.current) {
        setPlaying(false);
        setError('Audio is unavailable in this browser.');
      }
    }
  }, []);
  const changeTrack = (next: number) => {
    const target = (next + tracks.length) % tracks.length;
    if (playing) void play(target, 0);
    else {
      generation.current++;
      setIndex(target);
      setElapsed(0);
    }
    setQueue(false);
  };
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      const now = engine.current?.time() ?? 0;
      if (now >= song.duration)
        void play(repeat ? index : (index + (shuffle ? 2 : 1)) % tracks.length, 0);
      else setElapsed(Math.floor(now));
    }, 250);
    return () => window.clearInterval(timer);
  }, [playing, index, song.duration, play, repeat, shuffle]);
  useEffect(() => {
    if (!visible) pause();
  }, [visible, pause]);
  useEffect(() => {
    const hide = () => {
      if (document.hidden) pause();
    };
    document.addEventListener('visibilitychange', hide);
    return () => {
      generation.current++;
      engine.current?.stop();
      document.removeEventListener('visibilitychange', hide);
    };
  }, [pause]);
  const beginSeek = () => {
    resumeAfterSeek.current = playing;
    if (playing) pause();
  };
  const finishSeek = (value: number) => {
    if (resumeAfterSeek.current) {
      resumeAfterSeek.current = false;
      void play(index, value);
    }
  };
  return (
    <div className={`so-app ${playing ? 'so-playing' : ''}`}>
      <div className="so-layout" inert={queue || undefined}>
        <div className="so-head">
          <span className="il-app-wordmark">
            <AppMark app="sona" />
            Sona
          </span>
          <button
            className="il-app-icon"
            onClick={() => {
              setLikedOnly(false);
              setQueue(true);
            }}
            aria-label="Open music library"
          >
            <MoreHorizontal />
          </button>
        </div>
        <div className="so-now">
          <span className="so-equalizer" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>{' '}
          NOW PLAYING
        </div>
        <div key={index} className={`so-cover so-cover-${index}`}>
          <img
            src={song.cover}
            alt={
              index === 0
                ? 'A sculpted chrome knot reflected in violet on a tangerine record sleeve'
                : 'An iridescent folded ribbon on lavender album artwork'
            }
            width="640"
            height="640"
          />
          <span className="so-catalog">SA / 00{index + 1}</span>
          <span className="so-album-name">{song.album}</span>
        </div>
        <div className="so-track">
          <div>
            <h2>{song.title}</h2>
            <p>{song.artist}</p>
          </div>
          <button
            aria-label={liked.includes(index) ? 'Remove track from favorites' : 'Favorite track'}
            aria-pressed={liked.includes(index)}
            onClick={() =>
              setLiked((a) => (a.includes(index) ? a.filter((v) => v !== index) : [...a, index]))
            }
          >
            <Heart fill={liked.includes(index) ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="so-progress">
          <div className="so-wave">
            <svg viewBox="0 0 264 36" preserveAspectRatio="none" aria-hidden="true">
              {waveform.map((height, i) => (
                <rect
                  key={i}
                  x={i * 4}
                  y={(36 - height) / 2}
                  width="2.3"
                  height={height}
                  rx="1.1"
                  fill={i / waveform.length <= elapsed / song.duration ? '#e6a58c' : '#5d4e4d'}
                />
              ))}
            </svg>
            <input
              type="range"
              min="0"
              max={song.duration - 1}
              value={Math.min(elapsed, song.duration - 1)}
              aria-label="Seek through track"
              aria-valuetext={`${clock(elapsed)} of ${clock(song.duration)}`}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                beginSeek();
              }}
              onPointerUp={(e) => finishSeek(Number(e.currentTarget.value))}
              onPointerCancel={() => finishSeek(elapsed)}
              onKeyDown={(e) => {
                if (
                  ['ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'].includes(
                    e.key
                  ) &&
                  !e.repeat
                )
                  beginSeek();
              }}
              onKeyUp={(e) => finishSeek(Number(e.currentTarget.value))}
              onChange={(e) => setElapsed(Number(e.target.value))}
            />
          </div>
          <div className="so-times">
            <span>{clock(elapsed)}</span>
            <span>{clock(song.duration)}</span>
          </div>
        </div>
        <div className="so-controls">
          <button
            aria-label="Shuffle tracks"
            aria-pressed={shuffle}
            onClick={() => setShuffle(!shuffle)}
          >
            <Shuffle />
          </button>
          <button
            aria-label="Previous track"
            className="so-skip"
            onClick={() => changeTrack(index - 1)}
          >
            <SkipBack fill="currentColor" />
          </button>
          <button
            className="so-play"
            aria-label={playing ? 'Pause music' : 'Play music'}
            onClick={() => (playing ? pause() : void play(index, elapsed))}
          >
            {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
          </button>
          <button
            aria-label="Next track"
            className="so-skip"
            onClick={() => changeTrack(index + (shuffle ? 2 : 1))}
          >
            <SkipForward fill="currentColor" />
          </button>
          <button
            aria-label="Repeat current track"
            aria-pressed={repeat}
            onClick={() => setRepeat(!repeat)}
          >
            <Repeat />
          </button>
        </div>
        {error && (
          <p className="so-error" role="alert">
            {error}
          </p>
        )}
        <button
          className="so-queue-link"
          aria-label="Open listening queue"
          onClick={() => {
            setQueue(true);
            setLikedOnly(false);
          }}
        >
          <Headphones />
          <span>Listening queue</span>
          <ListMusic />
        </button>
      </div>
      {queue && (
        <PhoneSheet
          title="Your listening room"
          label="SONA / LIBRARY"
          onClose={() => setQueue(false)}
        >
          <div className="so-library-filters">
            <button aria-pressed={!likedOnly} onClick={() => setLikedOnly(false)}>
              All tracks
            </button>
            <button aria-pressed={likedOnly} onClick={() => setLikedOnly(true)}>
              Favorites ({liked.length})
            </button>
          </div>
          <div className="so-queue-list">
            {tracks.map(
              (t, i) =>
                (!likedOnly || liked.includes(i)) && (
                  <button key={t.title} onClick={() => changeTrack(i)}>
                    <img src={t.cover} width="64" height="64" alt="" />
                    <span>
                      <strong>{t.title}</strong>
                      <small>
                        {clock(t.duration)} / {t.artist}
                      </small>
                    </span>
                    {i === index ? <Check /> : <ChevronRight />}
                  </button>
                )
            )}
            {likedOnly && !liked.length && <p>Tap the heart on a track to keep it here.</p>}
          </div>
          <p className="so-sound-note">
            Original synthesized audio, played locally. No streaming account needed.
          </p>
        </PhoneSheet>
      )}
    </div>
  );
}
