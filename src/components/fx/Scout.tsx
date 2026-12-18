import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { Heart } from 'lucide-react';

function Butterfly() {
  return (
    <span className="butterfly" aria-hidden="true">
      <svg viewBox="0 0 100 100" fill="#291c18">
        <path
          d="M49 45Q47 18 41 19m10 26q7-29 10-26"
          fill="none"
          stroke="#291c18"
          strokeWidth="1.5"
        />
        <ellipse cx="50" cy="58" rx="3" ry="18" />
        {[0, 1].map((side) => (
          <g key={side} transform={side ? 'translate(100) scale(-1 1)' : ''}>
            <g className="wing">
              <path d="M50 55C39 28 11 10 5 15S4 48 21 56C6 68 22 96 36 85Q45 77 50 55Z" />
              <path
                fill="#ff7a0c"
                d="M47 53Q37 31 17 26Q24 43 47 53M46 56Q20 41 13 40Q17 52 46 56M47 58Q23 53 21 60Q16 68 29 77Q41 80 47 58"
              />
              <path
                d="m23 70 23-12-13 18m-8-41 12 2"
                fill="none"
                stroke="#49231f"
                strokeWidth="1.5"
              />
              <path
                d="M9 20q1 23 7 26m4 29 11 8"
                fill="none"
                stroke="#fff2c9"
                strokeLinecap="round"
                strokeDasharray="1 6"
                strokeWidth="3.25"
              />
            </g>
          </g>
        ))}
      </svg>
    </span>
  );
}

const spring = { stiffness: 88, damping: 18, mass: 0.7 };

export default function Scout({ still }: { still: boolean }) {
  const sprite = useRef<HTMLButtonElement>(null);
  const [hearts, setHearts] = useState(false);
  const horizontal = useSpring(0, spring);
  const vertical = useSpring(0, spring);
  const x = useTransform(horizontal, [-1, 1], ['-3%', '3%']);
  const y = useTransform(vertical, [-1, 1], ['-4%', '4%']);
  const tilt = useTransform(horizontal, [-1, 1], [-4, 3]);
  const nod = useTransform(vertical, [-1, 1], ['-1.2%', '1.2%']);

  useEffect(() => {
    const actor = sprite.current;
    const scene = actor?.closest('section');
    if (!actor || !scene || still) return;

    const follow = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const box = actor.getBoundingClientRect();
      const dx = event.clientX - (box.x + box.width * 0.42);
      const dy = event.clientY - (box.y + box.height * 0.27);
      // Limit travel to the curved part of the visor, even at the edges of the screen.
      const length = Math.max(box.width * 0.68, Math.hypot(dx, dy));
      horizontal.set(dx / length);
      vertical.set(dy / length);
    };
    const reset = () => {
      horizontal.set(0);
      vertical.set(0);
    };
    scene.addEventListener('pointermove', follow);
    scene.addEventListener('pointerleave', reset);
    return () => {
      scene.removeEventListener('pointermove', follow);
      scene.removeEventListener('pointerleave', reset);
    };
  }, [horizontal, vertical, still]);

  return (
    <motion.button
      className="scout"
      type="button"
      ref={sprite}
      onClick={() => setHearts(!hearts)}
      aria-label="Give Scout the robot heart eyes"
      aria-pressed={hearts}
      whileTap={still ? undefined : { scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 350, damping: 15 }}
    >
      <span className="flight" aria-hidden="true">
        <img
          className="torso"
          src="/images/scout-body.webp"
          width="1344"
          height="896"
          alt=""
          draggable="false"
          fetchPriority="high"
        />
        <motion.span className="head" style={{ rotate: tilt, y: nod }}>
          <img
            src="/images/scout-head.webp"
            width="1344"
            height="720"
            alt=""
            draggable="false"
            fetchPriority="high"
          />
          <motion.span className="eyes" style={{ x, y }}>
            {['left', 'right'].map((side) => (
              <span className={`eye ${side}`} key={side}>
                {hearts ? <Heart strokeWidth={0} fill="currentColor" /> : <i />}
              </span>
            ))}
          </motion.span>
          {hearts && (
            <span className="greeting">
              {[0, 1, 2].map((i) => (
                <Heart strokeWidth={0} fill="currentColor" key={i} />
              ))}
            </span>
          )}
        </motion.span>
        <img
          className="hand"
          src="/images/scout-wave.webp"
          width="320"
          height="320"
          alt=""
          draggable="false"
          fetchPriority="high"
        />
      </span>
      <Butterfly />
    </motion.button>
  );
}
