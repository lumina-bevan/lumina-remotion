import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { theme, architecture } from '../lib/theme';

const FlowStep: React.FC<{
  step: typeof architecture.flow[0];
  index: number;
  frame: number;
  fps: number;
  total: number;
}> = ({ step, index, frame, fps, total }) => {
  const delay = index * 20;
  const staggeredFrame = Math.max(0, frame - delay);

  const opacity = interpolate(staggeredFrame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const scale = spring({
    frame: staggeredFrame,
    fps,
    from: 0.5,
    to: 1,
    config: { damping: 12 },
  });

  // Pulse effect when step is "active"
  const pulsePhase = Math.max(0, frame - delay - 30);
  const pulse = 1 + Math.sin(pulsePhase * 0.1) * 0.03;

  // Connection line animation
  const lineProgress = interpolate(staggeredFrame, [20, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 24,
      }}
    >
      {/* Step circle */}
      <div
        style={{
          opacity,
          transform: `scale(${scale * pulse})`,
          width: 80,
          height: 80,
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${step.color}40 0%, ${step.color}20 100%)`,
          border: `2px solid ${step.color}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 0 30px ${step.color}40`,
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: 28 }}>{step.icon}</span>
      </div>

      {/* Step info */}
      <div
        style={{
          opacity,
          flex: 1,
        }}
      >
        <div
          style={{
            fontSize: 14,
            color: step.color,
            fontFamily: theme.fonts.mono,
            marginBottom: 4,
          }}
        >
          Step {step.step}
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: theme.colors.text.primary,
            fontFamily: theme.fonts.heading,
          }}
        >
          {step.label}
        </div>
      </div>

      {/* Connector arrow */}
      {index < total - 1 && (
        <div
          style={{
            width: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: `${lineProgress * 40}px`,
              height: 2,
              backgroundColor: theme.colors.text.muted,
              marginRight: 4,
            }}
          />
          <span
            style={{
              opacity: lineProgress,
              color: theme.colors.text.muted,
              fontSize: 20,
            }}
          >
            →
          </span>
        </div>
      )}
    </div>
  );
};

export const DataFlow: React.FC = () => {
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
          top: '50%',
          left: '50%',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(191, 129, 23, 0.08) 0%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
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
          Transaction Flow
        </h2>
        <p
          style={{
            fontSize: 22,
            color: theme.colors.text.muted,
            margin: '12px 0 0 0',
          }}
        >
          From intent to private settlement
        </p>
      </div>

      {/* Flow steps */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          maxWidth: 700,
          margin: '0 auto',
        }}
      >
        {architecture.flow.map((step, index) => (
          <FlowStep
            key={step.step}
            step={step}
            index={index}
            frame={frame}
            fps={fps}
            total={architecture.flow.length}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
