import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function TeddyMascot({
  pose = 'wave', // 'wave' | 'laptop' | 'envelope' | 'avatar'
  size = 280,
  hovered = false,
  onClick,
  className = '',
  label = 'Cute teddy bear mascot',
}) {
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    let timer;
    const scheduleBlink = () => {
      const wait = 2600 + Math.random() * 2400;
      timer = setTimeout(() => {
        setBlinking(true);
        setTimeout(() => {
          setBlinking(false);
          scheduleBlink();
        }, 160);
      }, wait);
    };

    scheduleBlink();
    return () => clearTimeout(timer);
  }, []);

  if (pose === 'avatar') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        role="img"
        aria-label={label}
        className={className}
      >
        <defs>
          <radialGradient id="avFur" cx="42%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#EACBA8" />
            <stop offset="55%" stopColor="#C8976D" />
            <stop offset="100%" stopColor="#9A6B44" />
          </radialGradient>
          <radialGradient id="avMuzzle" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFF5EA" />
            <stop offset="100%" stopColor="#E6CEB2" />
          </radialGradient>
        </defs>
        {/* Ears */}
        <circle cx="30" cy="34" r="18" fill="url(#avFur)" />
        <circle cx="30" cy="34" r="9.5" fill="#DA7B93" opacity="0.72" />
        <circle cx="90" cy="34" r="18" fill="url(#avFur)" />
        <circle cx="90" cy="34" r="9.5" fill="#DA7B93" opacity="0.72" />
        {/* Head */}
        <ellipse cx="60" cy="64" rx="38" ry="34" fill="url(#avFur)" />
        {/* Rosy cheeks */}
        <ellipse cx="36" cy="70" rx="8" ry="4.5" fill="#DA7B93" opacity="0.4" />
        <ellipse cx="84" cy="70" rx="8" ry="4.5" fill="#DA7B93" opacity="0.4" />
        {/* Muzzle */}
        <ellipse cx="60" cy="74" rx="16" ry="12.5" fill="url(#avMuzzle)" />
        {/* Eyes */}
        {blinking ? (
          <>
            <path d="M40 58 Q45 62 50 58" stroke="#2E151B" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M70 58 Q75 62 80 58" stroke="#2E151B" strokeWidth="3.2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="45" cy="57" r="5.5" fill="#2E151B" />
            <circle cx="43.2" cy="55" r="2" fill="#FFFFFF" />
            <circle cx="75" cy="57" r="5.5" fill="#2E151B" />
            <circle cx="73.2" cy="55" r="2" fill="#FFFFFF" />
          </>
        )}
        {/* Nose & smile */}
        <ellipse cx="60" cy="68" rx="5.5" ry="4" fill="#2E151B" />
        <ellipse cx="58.5" cy="66.8" rx="1.7" ry="1" fill="#FFFFFF" opacity="0.55" />
        <path
          d="M60 72 v3.5 M53.5 76.5 Q57 81 60 75.5 Q63 81 66.5 76.5"
          stroke="#2E151B"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Tiny bow */}
        <path d="M46 95 L60 89 L74 95 L60 101 Z" fill="#DA7B93" />
        <circle cx="60" cy="95" r="4.5" fill="#B85A73" />
      </svg>
    );
  }

  return (
    <motion.div
      onClick={onClick}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
      whileTap={{ scale: 0.96 }}
      className={`relative select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{ width: size, height: size * 1.06 }}
    >
      <svg
        viewBox="0 0 320 340"
        fill="none"
        className="h-full w-full drop-shadow-[0_24px_38px_rgba(1,0,1,0.5)]"
        role="img"
        aria-label={label}
      >
        <defs>
          {/* Plush fur gradients */}
          <radialGradient id="furBody" cx="42%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#F0D4B4" />
            <stop offset="48%" stopColor="#C8956B" />
            <stop offset="100%" stopColor="#94653F" />
          </radialGradient>
          <radialGradient id="furHead" cx="40%" cy="26%" r="72%">
            <stop offset="0%" stopColor="#F3D9BC" />
            <stop offset="50%" stopColor="#CB996E" />
            <stop offset="100%" stopColor="#996943" />
          </radialGradient>
          <radialGradient id="furEar" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#E6C39E" />
            <stop offset="100%" stopColor="#9B6B44" />
          </radialGradient>
          <radialGradient id="creamPad" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF7EE" />
            <stop offset="100%" stopColor="#E6CBB0" />
          </radialGradient>
          <linearGradient id="bowGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EE9CB1" />
            <stop offset="55%" stopColor="#DA7B93" />
            <stop offset="100%" stopColor="#B3546D" />
          </linearGradient>
          <linearGradient id="laptopBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#376E6F" />
            <stop offset="100%" stopColor="#1C3334" />
          </linearGradient>
          <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#010001" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#010001" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="160" cy="318" rx="88" ry="15" fill="url(#floorShadow)" />

        {/* Body */}
        <ellipse cx="160" cy="238" rx="68" ry="62" fill="url(#furBody)" />
        {/* Soft cream belly */}
        <ellipse cx="160" cy="246" rx="40" ry="37" fill="url(#creamPad)" opacity="0.95" />

        {/* Feet / Legs */}
        <g>
          <ellipse cx="116" cy="292" rx="28" ry="20" fill="url(#furBody)" transform="rotate(-12 116 292)" />
          <ellipse cx="113" cy="293" rx="15" ry="11" fill="url(#creamPad)" transform="rotate(-12 113 293)" />
          <circle cx="105" cy="283" r="3.2" fill="#DA7B93" opacity="0.55" />
          <circle cx="113" cy="281" r="3.2" fill="#DA7B93" opacity="0.55" />
          <circle cx="121" cy="283" r="3.2" fill="#DA7B93" opacity="0.55" />

          <ellipse cx="204" cy="292" rx="28" ry="20" fill="url(#furBody)" transform="rotate(12 204 292)" />
          <ellipse cx="207" cy="293" rx="15" ry="11" fill="url(#creamPad)" transform="rotate(12 207 293)" />
          <circle cx="199" cy="283" r="3.2" fill="#DA7B93" opacity="0.55" />
          <circle cx="207" cy="281" r="3.2" fill="#DA7B93" opacity="0.55" />
          <circle cx="215" cy="283" r="3.2" fill="#DA7B93" opacity="0.55" />
        </g>

        {/* Left Arm */}
        <motion.g
          animate={
            pose === 'wave'
              ? hovered
                ? { rotate: [0, -18, 8, -14, 0] }
                : { rotate: [0, -10, 0] }
              : { rotate: 0 }
          }
          transition={{
            duration: hovered ? 0.9 : 3.2,
            repeat: hovered ? 1 : Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '108px 206px' }}
        >
          {pose === 'wave' ? (
            <>
              <ellipse cx="80" cy="186" rx="22" ry="38" fill="url(#furBody)" transform="rotate(-48 80 186)" />
              <ellipse cx="64" cy="171" rx="10" ry="12" fill="url(#creamPad)" transform="rotate(-30 64 171)" />
              <circle cx="62" cy="166" r="2.6" fill="#DA7B93" opacity="0.55" />
            </>
          ) : (
            <ellipse cx="102" cy="236" rx="22" ry="36" fill="url(#furBody)" transform="rotate(28 102 236)" />
          )}
        </motion.g>

        {/* Right Arm */}
        <ellipse
          cx="218"
          cy="236"
          rx="22"
          ry="36"
          fill="url(#furBody)"
          transform={pose === 'wave' ? 'rotate(-22 218 236)' : 'rotate(-32 218 236)'}
        />

        {/* Pose prop: Laptop (for Projects section) */}
        {pose === 'laptop' && (
          <g transform="translate(106, 224)">
            <rect x="0" y="0" width="108" height="62" rx="10" fill="url(#laptopBody)" stroke="#DA7B93" strokeWidth="2.5" />
            <rect x="6" y="6" width="96" height="50" rx="6" fill="#0F1C1D" opacity="0.55" />
            <circle cx="54" cy="31" r="10" fill="#DA7B93" opacity="0.9" />
            <path d="M50 31 L53 34 L58.5 28" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="-10" y="58" width="128" height="9" rx="4.5" fill="#2F4454" stroke="#367D8A" strokeWidth="1.5" />
          </g>
        )}

        {/* Pose prop: Cute Envelope (for Contact section) */}
        {pose === 'envelope' && (
          <g transform="translate(110, 228)">
            <rect x="0" y="0" width="100" height="66" rx="10" fill="#FFF7EE" stroke="#DA7B93" strokeWidth="2.8" />
            <path d="M4 6 L50 38 L96 6" stroke="#DA7B93" strokeWidth="2.6" strokeLinejoin="round" fill="none" />
            {/* Dusty rose heart seal */}
            <path
              d="M50 43 C44 38, 40 31, 46 27 C49 25, 50 28, 50 29 C50 28, 51 25, 54 27 C60 31, 56 38, 50 43 Z"
              fill="#DA7B93"
            />
          </g>
        )}

        {/* Head group with gentle hover tilt */}
        <motion.g
          animate={{ rotate: hovered ? 6 : 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 16 }}
          style={{ transformOrigin: '160px 180px' }}
        >
          {/* Ears */}
          <g>
            <circle cx="96" cy="76" r="32" fill="url(#furEar)" />
            <circle cx="96" cy="76" r="17" fill="#DA7B93" opacity="0.65" />
            <circle cx="224" cy="76" r="32" fill="url(#furEar)" />
            <circle cx="224" cy="76" r="17" fill="#DA7B93" opacity="0.65" />
          </g>

          {/* Soft plush head */}
          <ellipse cx="160" cy="126" rx="76" ry="67" fill="url(#furHead)" />

          {/* Tiny fur tuft */}
          <path
            d="M150 61 Q158 49 166 60 Q171 52 175 63"
            stroke="#C8956B"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Soft rosy cheeks */}
          <ellipse cx="108" cy="138" rx="16" ry="9" fill="#DA7B93" opacity="0.38" />
          <ellipse cx="212" cy="138" rx="16" ry="9" fill="#DA7B93" opacity="0.38" />

          {/* Subtle eyebrows */}
          <path d="M117 98 Q128 92 138 97" stroke="#6F462A" strokeWidth="2.8" strokeLinecap="round" opacity="0.7" />
          <path d="M182 97 Q192 92 203 98" stroke="#6F462A" strokeWidth="2.8" strokeLinecap="round" opacity="0.7" />

          {/* Large expressive eyes with blinking */}
          {blinking ? (
            <>
              <path d="M117 118 Q128 126 139 118" stroke="#2E151B" strokeWidth="4.2" strokeLinecap="round" />
              <path d="M181 118 Q192 126 203 118" stroke="#2E151B" strokeWidth="4.2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="128" cy="116" r="11.5" fill="#2E151B" />
              <circle cx="124" cy="111.5" r="4.2" fill="#FFFFFF" />
              <circle cx="132" cy="120" r="1.8" fill="#FFFFFF" opacity="0.85" />

              <circle cx="192" cy="116" r="11.5" fill="#2E151B" />
              <circle cx="188" cy="111.5" r="4.2" fill="#FFFFFF" />
              <circle cx="196" cy="120" r="1.8" fill="#FFFFFF" opacity="0.85" />
            </>
          )}

          {/* Cream muzzle */}
          <ellipse cx="160" cy="146" rx="31" ry="24" fill="url(#creamPad)" />

          {/* Nose */}
          <ellipse cx="160" cy="136" rx="11" ry="8" fill="#2E151B" />
          <ellipse cx="156.5" cy="133.5" rx="3.5" ry="1.8" fill="#FFFFFF" opacity="0.5" />

          {/* Cute smile */}
          <path
            d="M160 144 V152 M145 153 Q153 163 160 151 Q167 163 175 153"
            stroke="#2E151B"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </motion.g>

        {/* Signature Dusty-Rose Bow Tie */}
        <g transform="translate(160, 190)">
          {/* Ribbon tails */}
          <path d="M-8 6 L-22 30 L-10 26 L-2 10 Z" fill="#B3546D" />
          <path d="M8 6 L22 30 L10 26 L2 10 Z" fill="#B3546D" />
          {/* Bow wings */}
          <path d="M0 0 C-18 -16 -38 -12 -36 4 C-34 18 -14 14 0 3 Z" fill="url(#bowGrad)" />
          <path d="M0 0 C18 -16 38 -12 36 4 C34 18 14 14 0 3 Z" fill="url(#bowGrad)" />
          {/* Center knot */}
          <ellipse cx="0" cy="2" rx="9" ry="8" fill="#B3546D" />
          <ellipse cx="-2" cy="0" rx="3" ry="2" fill="#F2B8C6" opacity="0.5" />
        </g>
      </svg>
    </motion.div>
  );
}
