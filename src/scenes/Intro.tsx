import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { theme } from '../lib/theme';

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo animation
  const logoScale = spring({
    frame,
    fps,
    from: 0,
    to: 1,
    config: { damping: 12 },
  });

  const logoRotate = spring({
    frame,
    fps,
    from: -180,
    to: 0,
    config: { damping: 15 },
  });

  // Tagline fade in
  const taglineOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const taglineY = spring({
    frame: frame - 30,
    fps,
    from: 30,
    to: 0,
    config: { damping: 12 },
  });

  // Subtitle
  const subtitleOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: theme.colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: theme.fonts.heading,
      }}
    >
      {/* Radial glow background */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: theme.gradients.radial,
        }}
      />

      {/* Logo */}
      <div
        style={{
          transform: `scale(${logoScale}) rotate(${logoRotate}deg)`,
          marginBottom: 40,
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 30,
            background: theme.gradients.gold,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 60px rgba(191, 129, 23, 0.4)',
          }}
        >
          <span style={{ fontSize: 60, color: 'white', fontWeight: 700 }}>L</span>
        </div>
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: taglineOpacity,
          transform: `translateY(${taglineY}px)`,
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: 72,
            fontWeight: 700,
            background: theme.gradients.gold,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: 0,
            letterSpacing: -2,
          }}
        >
          Lumina Engine
        </h1>
      </div>

      {/* Subtitle */}
      <div
        style={{
          opacity: subtitleOpacity,
          marginTop: 20,
        }}
      >
        <p
          style={{
            fontSize: 28,
            color: theme.colors.text.secondary,
            fontFamily: theme.fonts.body,
            margin: 0,
          }}
        >
          Private Trading on Miden
        </p>
      </div>
    </AbsoluteFill>
  );
};
