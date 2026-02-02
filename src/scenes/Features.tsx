import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { theme, architecture } from '../lib/theme';

const FeatureCard: React.FC<{
  feature: typeof architecture.features[0];
  index: number;
  frame: number;
  fps: number;
}> = ({ feature, index, frame, fps }) => {
  const delay = index * 15;
  const staggeredFrame = Math.max(0, frame - delay);

  const scale = spring({
    frame: staggeredFrame,
    fps,
    from: 0.8,
    to: 1,
    config: { damping: 12 },
  });

  const opacity = interpolate(staggeredFrame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const translateY = spring({
    frame: staggeredFrame,
    fps,
    from: 40,
    to: 0,
    config: { damping: 12 },
  });

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale}) translateY(${translateY}px)`,
        background: theme.colors.surface,
        borderRadius: 20,
        padding: 32,
        border: `1px solid ${theme.colors.surfaceHover}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        width: 320,
      }}
    >
      {/* Icon */}
      <div
        style={{
          fontSize: 48,
          marginBottom: 16,
        }}
      >
        {feature.icon}
      </div>

      {/* Name */}
      <h3
        style={{
          fontSize: 24,
          fontWeight: 600,
          color: theme.colors.text.primary,
          margin: '0 0 12px 0',
          fontFamily: theme.fonts.heading,
        }}
      >
        {feature.name}
      </h3>

      {/* Description */}
      <p
        style={{
          fontSize: 16,
          color: theme.colors.text.muted,
          margin: 0,
          lineHeight: 1.5,
        }}
      >
        {feature.description}
      </p>
    </div>
  );
};

export const Features: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: theme.colors.background,
        padding: 80,
        fontFamily: theme.fonts.body,
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          right: '20%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34, 197, 94, 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Title */}
      <div style={{ opacity: titleOpacity, marginBottom: 60, textAlign: 'center' }}>
        <h2
          style={{
            fontSize: 48,
            fontWeight: 700,
            color: theme.colors.text.primary,
            margin: 0,
            fontFamily: theme.fonts.heading,
          }}
        >
          Key Features
        </h2>
        <p
          style={{
            fontSize: 22,
            color: theme.colors.text.muted,
            margin: '12px 0 0 0',
          }}
        >
          Private DeFi primitives built on Miden
        </p>
      </div>

      {/* Features grid */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 24,
          flexWrap: 'wrap',
        }}
      >
        {architecture.features.map((feature, index) => (
          <FeatureCard
            key={feature.name}
            feature={feature}
            index={index}
            frame={frame}
            fps={fps}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
