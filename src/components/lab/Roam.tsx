import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronRight,
  Clock3,
  Compass,
  Footprints,
  MapPin,
  Mountain,
  Route,
} from 'lucide-react';
import { AppMark, PhoneSheet } from './Device';

type RoamPage = 'discover' | 'route' | 'saved';
const stops = [
  {
    name: 'Col Raiser',
    distance: '0.0 km',
    note: 'The starting point beside the upper cable car station.',
  },
  {
    name: 'Pieralongia',
    distance: '2.4 km',
    note: 'A quiet meadow beneath the twin rock formations.',
  },
  {
    name: 'Seceda summit',
    distance: '4.6 km',
    note: 'The open ridgeline and its panoramic summit viewpoint.',
  },
  {
    name: 'Return path',
    distance: '6.8 km',
    note: 'Follow the meadow path back to the starting point.',
  },
];

function TrailMap({ stop }: { stop: number }) {
  const points = [
    [34, 135],
    [78, 90],
    [161, 39],
    [204, 111],
  ];
  return (
    <svg
      className="ro-map-art"
      viewBox="0 0 240 164"
      role="img"
      aria-label={`Illustrated trail route, ${stops[stop].name} selected`}
    >
      <rect width="240" height="164" fill="#26342b" />
      {Array.from({ length: 20 }, (_, i) => (
        <path
          key={i}
          d={`M${-70 + i * 8} 192 C ${-80 + i * 9} 82 ${180 + i * 2} ${180 - i * 8} ${137 + i * 9} 53 S ${180 + i * 7} -4 ${90 + i * 8} -30`}
          stroke="#799574"
          fill="none"
          strokeWidth=".8"
          opacity=".32"
        />
      ))}
      <path
        d="m34 135 15-6-7-11 27-8-6-10 15-10 25-13-4-8 31-6-2-11 33-13 12 11-10 9 10 14-3 14 17 8 17 16"
        fill="none"
        stroke="#d8efaa"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {points.map(([x, y], i) => (
        <g key={x}>
          {i === stop && <circle cx={x} cy={y} r="11" fill="#dbf6b0" opacity=".2" />}
          <circle
            cx={x}
            cy={y}
            r={i === stop ? 4.5 : 3}
            fill={i === stop ? '#e8ffbc' : '#28332d'}
            stroke="#e5ffc0"
            strokeWidth="2"
          />
        </g>
      ))}
      <text x="12" y="18" fill="#d8e8ce" fontSize="8" fontFamily="monospace">
        N ↑
      </text>
      <text x="145" y="149" fill="#c2d1bb" fontSize="7.5" letterSpacing="1" fontFamily="monospace">
        ILLUSTRATED ROUTE
      </text>
    </svg>
  );
}

export default function Roam() {
  const [page, setPage] = useState<RoamPage>('discover');
  const [saved, setSaved] = useState(false);
  const [details, setDetails] = useState(false);
  const [stop, setStop] = useState(0);
  useEffect(() => {
    try {
      setSaved(localStorage.getItem('il-roam-saved') === 'yes');
    } catch {
      /* Private preview. */
    }
  }, []);
  const save = () => {
    setSaved(!saved);
    try {
      localStorage.setItem('il-roam-saved', saved ? 'no' : 'yes');
    } catch {
      /* Session-only state also works. */
    }
  };
  return (
    <div className="ro-app">
      <div className="ro-content" inert={details || undefined}>
        {page === 'discover' ? (
          <>
            <div className="ro-landscape">
              <img
                className="ro-mountain"
                src="/lab/seceda.webp"
                alt="The jagged Seceda ridgeline above a green alpine valley in the Dolomites"
                width="640"
                height="920"
                fetchPriority="high"
              />
              <div className="ro-photo-shade" />
              <div className="ro-brand-row">
                <span className="il-app-wordmark">
                  <AppMark app="roam" />
                  Roam
                </span>
                <button
                  className={`ro-save ${saved ? 'is-saved' : ''}`}
                  aria-label={saved ? 'Remove saved trail' : 'Save trail'}
                  aria-pressed={saved}
                  onClick={save}
                >
                  <Bookmark fill={saved ? 'currentColor' : 'none'} />
                </button>
              </div>
              <div className="ro-destination">
                <span className="ro-trail-label">
                  <i /> TRAIL OF THE DAY
                </span>
                <h2>
                  Seceda
                  <br />
                  <em>Ridgeline.</em>
                </h2>
                <span className="ro-location">
                  <MapPin /> Dolomites, Italy
                </span>
              </div>
            </div>
            <div className="ro-trail-bottom">
              <div className="ro-metrics">
                <div>
                  <Footprints />
                  <strong>6.8 km</strong>
                  <span>Distance</span>
                </div>
                <div>
                  <Clock3 />
                  <strong>3.5 hrs</strong>
                  <span>Duration</span>
                </div>
                <div>
                  <Mountain />
                  <strong>Moderate</strong>
                  <span>Difficulty</span>
                </div>
              </div>
              <button className="ro-primary" onClick={() => setDetails(true)}>
                Explore trail <ArrowUpRight />
              </button>
            </div>
          </>
        ) : page === 'route' ? (
          <div className="ro-inner-page il-screen-enter">
            <div className="ro-inner-heading">
              <span className="il-app-wordmark">
                <AppMark app="roam" />
                Roam
              </span>
              <Route />
            </div>
            <span className="il-app-label">ROUTE GUIDE</span>
            <h2>The ridgeline.</h2>
            <p className="ro-subtitle">Four stops, one alpine loop.</p>
            <TrailMap stop={stop} />
            <div className="ro-stops">
              {stops.map((s, i) => (
                <button key={s.name} aria-pressed={stop === i} onClick={() => setStop(i)}>
                  <i>{i + 1}</i>
                  <span>{s.name}</span>
                  <small>{s.distance}</small>
                </button>
              ))}
            </div>
            <p className="ro-route-note" aria-live="polite">
              {stops[stop].note}
            </p>
          </div>
        ) : (
          <div className="ro-inner-page il-screen-enter">
            <div className="ro-inner-heading">
              <span className="il-app-wordmark">
                <AppMark app="roam" />
                Roam
              </span>
              <Bookmark />
            </div>
            <span className="il-app-label">YOUR COLLECTION</span>
            <h2>Saved trails.</h2>
            {saved ? (
              <button className="ro-saved-trail" onClick={() => setPage('discover')}>
                <img src="/lab/seceda.webp" alt="Seceda trail" />
                <div>
                  <strong>Seceda Ridgeline</strong>
                  <small>6.8 km / Dolomites, Italy</small>
                </div>
                <ChevronRight />
              </button>
            ) : (
              <div className="ro-no-saves">
                <Bookmark />
                <h3>A little wanderlist.</h3>
                <p>Save trails to keep them here for your next adventure.</p>
                <button className="ro-primary" onClick={() => setPage('discover')}>
                  Discover a trail <ArrowRight />
                </button>
              </div>
            )}
          </div>
        )}
        <nav className="ro-nav" aria-label="Roam navigation">
          {(
            [
              { id: 'discover', label: 'Discover', Icon: Compass },
              { id: 'route', label: 'Trail map', Icon: Route },
              { id: 'saved', label: 'Saved', Icon: Bookmark },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              aria-current={page === id ? 'page' : undefined}
              onClick={() => setPage(id)}
            >
              <Icon />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>
      {details && (
        <PhoneSheet title="Seceda Ridgeline" label="TRAIL NOTES" onClose={() => setDetails(false)}>
          <p>A ridgeline walk above Val Gardena, with open meadows and views of the Odle peaks.</p>
          <dl className="ro-details">
            <div>
              <dt>Distance</dt>
              <dd>6.8 km loop</dd>
            </div>
            <div>
              <dt>Elevation gain</dt>
              <dd>420 m</dd>
            </div>
            <div>
              <dt>Trailhead</dt>
              <dd>Col Raiser</dd>
            </div>
          </dl>
          <button
            className="ro-primary"
            onClick={() => {
              setDetails(false);
              setPage('route');
            }}
          >
            View trail map <Route />
          </button>
          <button className="il-sheet-secondary" onClick={save}>
            {saved ? <Check /> : <Bookmark />}
            {saved ? 'Saved to your collection' : 'Save this trail'}
          </button>
        </PhoneSheet>
      )}
    </div>
  );
}
