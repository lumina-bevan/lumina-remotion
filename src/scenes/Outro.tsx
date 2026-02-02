import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { theme } from '../lib/theme';

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo animation
  const logoScale = spring({
    frame,
    fps,
    from: 0.8,
    to: 1,
    config: { damping: 12 },
  });

  const logoOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Tagline
  const taglineOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Links fade in
  const linksOpacity = interpolate(frame, [40, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle glow pulse
  const glowIntensity = 0.15 + Math.sin(frame * 0.05) * 0.05;

  return (
    <AbsoluteFill
      style={{
        background: theme.colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: theme.fonts.heading,
      }}
    >
      {/* Animated radial glow */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `radial-gradient(ellipse at center, rgba(233, 192, 110, ${glowIntensity}) 0%, transparent 60%)`,
        }}
      />

      {/* Logo */}
      <div
        style={{
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
          marginBottom: 30,
        }}
      >
        <div
          style={{
            width: 100,
            height: 100,
            borderRadius: 25,
            background: theme.gradients.gold,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 20px 60px rgba(191, 129, 23, 0.4)',
          }}
        >
          <span style={{ fontSize: 50, color: 'white', fontWeight: 700 }}>L</span>
        </div>
      </div>

      {/* Tagline */}
      <div style={{ opacity: taglineOpacity, textAlign: 'center' }}>
        <h1
          style={{
            fontSize: 56,
            fontWeight: 700,
            background: theme.gradients.gold,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: 0,
            letterSpacing: -1,
          }}
        >
          Lumina Engine
        </h1>
        <p
          style={{
            fontSize: 24,
            color: theme.colors.text.secondary,
            fontFamily: theme.fonts.body,
            margin: '16px 0 0 0',
          }}
        >
          The Future of Private DeFi
        </p>
      </div>

      {/* Links/CTA */}
      <div
        style={{
          opacity: linksOpacity,
          marginTop: 50,
          display: 'flex',
          gap: 30,
        }}
      >
        <div
          style={{
            padding: '12px 24px',
            borderRadius: 12,
            border: `1px solid ${theme.colors.surfaceHover}`,
            backgroundColor: theme.colors.surface,
            color: theme.colors.text.primary,
            fontSize: 16,
            fontFamily: theme.fonts.mono,
          }}
        >
          Built on Miden
        </div>
        <div
          style={{
            padding: '12px 24px',
            borderRadius: 12,
            border: `1px solid ${theme.colors.surfaceHover}`,
            backgroundColor: theme.colors.surface,
            color: theme.colors.text.primary,
            fontSize: 16,
            fontFamily: theme.fonts.mono,
          }}
        >
          Zero-Knowledge Privacy
        </div>
      </div>

      {/* Version tag */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          opacity: linksOpacity * 0.6,
          color: theme.colors.text.muted,
          fontSize: 14,
          fontFamily: theme.fonts.mono,
        }}
      >
        v0.1.0 • Powered by Miden zkVM
      </div>
    </AbsoluteFill>
  );
};
