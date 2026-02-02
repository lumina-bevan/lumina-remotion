import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { theme, architecture } from '../lib/theme';

const LayerBox: React.FC<{
  layer: typeof architecture.layers[0];
  index: number;
  frame: number;
  fps: number;
}> = ({ layer, index, frame, fps }) => {
  const delay = index * 12;
  const staggeredFrame = Math.max(0, frame - delay);

  const opacity = interpolate(staggeredFrame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const translateX = spring({
    frame: staggeredFrame,
    fps,
    from: -80,
    to: 0,
    config: { damping: 12 },
  });

  const itemsOpacity = interpolate(staggeredFrame, [15, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${translateX}px)`,
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        marginBottom: 16,
      }}
    >
      {/* Layer indicator */}
      <div
        style={{
          width: 6,
          height: 70,
          borderRadius: 3,
          backgroundColor: layer.color,
          boxShadow: `0 0 20px ${layer.color}60`,
        }}
      />

      {/* Layer content */}
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
          <h3
            style={{
              fontSize: 28,
              fontWeight: 600,
              color: theme.colors.text.primary,
              margin: 0,
              fontFamily: theme.fonts.heading,
            }}
          >
            {layer.name}
          </h3>
          <span
            style={{
              fontSize: 16,
              color: theme.colors.text.muted,
              fontFamily: theme.fonts.body,
            }}
          >
            {layer.description}
          </span>
        </div>

        {/* Items */}
        <div
          style={{
            display: 'flex',
            gap: 12,
            marginTop: 12,
            opacity: itemsOpacity,
            flexWrap: 'wrap',
          }}
        >
          {layer.items.map((item, i) => (
            <div
              key={item}
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                backgroundColor: `${layer.color}20`,
                border: `1px solid ${layer.color}40`,
                fontSize: 14,
                fontFamily: theme.fonts.mono,
                color: layer.color,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Arrow between layers
const FlowArrow: React.FC<{ index: number; frame: number }> = ({ index, frame }) => {
  const delay = index * 12 + 20;
  const opacity = interpolate(frame - delay, [0, 10], [0, 0.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        opacity,
        display: 'flex',
        justifyContent: 'center',
        marginLeft: 50,
        marginBottom: 8,
        color: theme.colors.text.muted,
        fontSize: 20,
      }}
    >
      ↓
    </div>
  );
};

export const Architecture: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title animation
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
          left: '30%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(191, 129, 23, 0.1) 0%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Title */}
      <div style={{ opacity: titleOpacity, marginBottom: 60 }}>
        <h2
          style={{
            fontSize: 48,
            fontWeight: 700,
            color: theme.colors.text.primary,
            margin: 0,
            fontFamily: theme.fonts.heading,
          }}
        >
          Architecture
        </h2>
        <p
          style={{
            fontSize: 22,
            color: theme.colors.text.muted,
            margin: '12px 0 0 0',
          }}
        >
          Clean layers from UI to blockchain
        </p>
      </div>

      {/* Layers */}
      <div style={{ position: 'relative' }}>
        {architecture.layers.map((layer, index) => (
          <div key={layer.id}>
            <LayerBox layer={layer} index={index} frame={frame} fps={fps} />
            {index < architecture.layers.length - 1 && (
              <FlowArrow index={index} frame={frame} />
            )}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
